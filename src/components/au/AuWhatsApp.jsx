const AuWhatsApp = ({ number = '923471245257' }) => (
  <a
    href={`https://wa.me/${number}`}
    target="_blank"
    rel="noopener"
    className="au-wa-float"
    aria-label="Message us on WhatsApp"
    data-el-track="whatsapp-floating-button"
    data-track-cta="whatsapp-floating-button"
  >
    <svg viewBox="0 0 32 32" fill="currentColor">
      <path d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.7 2 6.7L4.3 28l6.5-1.7a12 12 0 0 0 5.2 1.2c6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.5c-2 0-4-.5-5.7-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.5 10.5 0 0 1 5.5 15C5.5 9.2 10.2 4.5 16 4.5S26.5 9.2 26.5 15 21.8 24.5 16 24.5zm5.4-6.2c-.3-.1-1.7-.8-2-1-.2-.1-.4-.1-.6.2-.2.2-.7 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3-.1-.4.1-.6l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.2.2-1 .9-1 2.3s1 2.7 1.2 2.9c.2.2 2 3.1 5 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4 0-.2-.3-.3-.6-.4z" />
    </svg>
    <span>Message us</span>
  </a>
);

export default AuWhatsApp;
