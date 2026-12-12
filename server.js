require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const compression = require("compression");
const { createProxyMiddleware } = require("http-proxy-middleware");

const routeCache = new Map();

const NEXT_PORT = process.env.NEXT_PORT || "3005";

async function doesNextJsHandleRoute(reqPath) {
  const pathOnly = reqPath.split('?')[0];

  if (routeCache.has(pathOnly)) {
    return routeCache.get(pathOnly);
  }

  try {
    let res = await fetch(`http://127.0.0.1:${NEXT_PORT}${pathOnly}`, {
      method: "HEAD",
      redirect: "manual", 
    });

    let exists = res.status !== 404;

    // If 404 and path has uppercase letters, try lowercase path matching
    if (!exists && pathOnly !== pathOnly.toLowerCase()) {
      const lowerRes = await fetch(`http://127.0.0.1:${NEXT_PORT}${pathOnly.toLowerCase()}`, {
        method: "HEAD",
        redirect: "manual", 
      });
      exists = lowerRes.status !== 404;
    }

    if (routeCache.size > 10000) {
      routeCache.clear();
    }
    
    routeCache.set(pathOnly, exists);
    return exists;
  } catch (err) {
    console.error(`Error checking route ${pathOnly} in Next.js:`, err.message);
    return true;
  }
}

const server = express();

server.disable("x-powered-by");
server.set("trust proxy", 1);
server.use(morgan("combined"));
server.use(compression());

// Legacy WordPress spam URLs: answer 410 Gone here, before the route cache,
// Next.js and the legacy fallback. Only numeric /products/{id} is matched.
// Keep in sync with GONE_PATH in src/proxy.js (E-04).
const GONE_PATH = /^[/](?:ctg|sf|mbr|ja)(?:[/]|$)|^[/]products[/][0-9]+[/]?$|^[/](?:wp-[^/]+[.]php|xmlrpc[.]php)[/]?$|^[/]wp-(?:admin|content|includes|json)(?:[/]|$)/i;

// Volvo: one 301 straight to the live project page, with or without a slash.
const VOLVO_PATH = /^[/]volvo-configurator[/]?$/;

// Static tours hosted on legacy.elipsestudio.com. Handled here (before Next.js) so the
// URL with a trailing slash goes to legacy in ONE 301 instead of Next's 308 (slash
// stripped) followed by the 301 from next.config.ts. Keep in sync with that file.
const LEGACY_TOURS = {
  "/Hyperstar-360-tour": "/Hyperstar-360-tour/",
  "/ChristmasMarket_360_Virtual_Tour": "/ChristmasMarket_360_Virtual_Tour/",
  "/ChristmasMarket_360_Virtual_Tour/index.htm": "/ChristmasMarket_360_Virtual_Tour/",
  "/office-tour": "/office-tour/",
  "/apartment-tour": "/apartment-tour/",
  "/kumar-residence-360-vitrual-tour": "/kumar-residence-360-vitrual-tour/",
  "/Steering_Configurator": "/Steering_Configurator/",
  "/Metatour": "/Metatour/",
};
const LEGACY_ORIGIN = (process.env.LEGACY_URL || "https://legacy.elipsestudio.com").replace(/\/$/, "");

server.use((req, res, next) => {
  const tourTarget = LEGACY_TOURS[req.path.replace(/\/+$/, "")];
  if (tourTarget) {
    return res.redirect(301, LEGACY_ORIGIN + tourTarget);
  }

  if (GONE_PATH.test(req.path)) {
    res.set({ "X-Robots-Tag": "noindex", "Cache-Control": "no-store" });
    return res.status(410).type("text/plain").send("410 Gone");
  }

  if (VOLVO_PATH.test(req.path)) {
    const q = req.originalUrl.indexOf("?");
    const search = q === -1 ? "" : req.originalUrl.slice(q);
    return res.redirect(301, "https://elipsestudio.com/project/volvo-configurator" + search);
  }

  next();
});

const nextTarget = `http://127.0.0.1:${NEXT_PORT}`;
const legacyTarget = (process.env.LEGACY_URL || "https://legacy.elipsestudio.com").replace(/\/$/, '');

const smartProxy = createProxyMiddleware({
  target: nextTarget,
  
  router: async function (req) {
    // Static Next.js assets always go to Next.js
    if (req.url.startsWith("/_next") || req.url === "/favicon.ico") {
      return nextTarget;
    }

    // API & upload routes MUST always go to Next.js (which proxies to backend).
    // Routing these to legacy causes CORS errors because the Origin header
    // becomes legacy.elipsestudio.com which is not in the backend CORS whitelist.
    if (
      req.url.startsWith("/api/") ||
      req.url.startsWith("/uploads/") ||
      req.url.startsWith("/media/") ||
      req.url.startsWith("/sitemap") ||
      req.url.startsWith("/robots.txt")
    ) {
      return nextTarget;
    }

    const existsInNextJs = await doesNextJsHandleRoute(req.url);

    if (!existsInNextJs) {
      console.log(`[PROXY] Routing to LEGACY: ${req.url}`);
      return legacyTarget;
    }

    return nextTarget;
  },

  changeOrigin: true,

  cookieDomainRewrite: {
    "*": ""
  },

  onProxyReq: (proxyReq, req) => {
    // Ensure the Origin header always reflects the production domain,
    // not the legacy domain — prevents backend CORS rejections.
    const host = req.headers.host || "elipsestudio.com";
    const origin = `https://${host}`;
    proxyReq.setHeader("origin", origin);
    proxyReq.setHeader("referer", origin + req.url);
  },

  onProxyRes: (proxyRes, req, res) => {
    if (proxyRes.headers.location) {
      const currentHost = req.headers.host || "elipsestudio.com";
      // Cleanly rewrite legacy domain or invalid 'true' string in Location header to current domain
      proxyRes.headers.location = proxyRes.headers.location
        .replace(/https?:\/\/(legacy\.elipsestudio\.com|true)/gi, `https://${currentHost}`);
    }
  },

  onError: (err, req, res) => {
    console.error("[PROXY ERROR]", err.message);
    if (!res.headersSent) {
      res.status(502).send("Bad Gateway");
    }
  },
});

server.all("*", smartProxy);

const port = parseInt(process.env.PORT || "3000", 10);
server.listen(port, "127.0.0.1", (err) => {
  if (err) throw err;
  console.log(`> Express Proxy listening on http://127.0.0.1:${port}`);
  console.log(`> Intelligent Routing enabled.`);
});
