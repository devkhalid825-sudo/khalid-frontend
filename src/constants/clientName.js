// The Client model has no field for the contact's name, so it is stored as the first
// line of `blurb` ("client-name:<encoded name>") and split off again before display.
const PREFIX = 'client-name:';

export function splitBlurb(value) {
  const str = String(value || '');
  if (!str.startsWith(PREFIX)) return { clientName: '', blurb: str };
  const [first, ...rest] = str.slice(PREFIX.length).split('\n');
  let clientName = first;
  try {
    clientName = decodeURIComponent(first);
  } catch {}
  return { clientName, blurb: rest.join('\n') };
}

export function joinBlurb(clientName, blurb) {
  const name = String(clientName || '').trim();
  const text = String(blurb || '').trim();
  return name ? `${PREFIX}${encodeURIComponent(name)}\n${text}` : text;
}
