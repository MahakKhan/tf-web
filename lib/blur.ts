// Tiny navy-tinted placeholder shown while a photo loads, so cards never flash grey or blank.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="6"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b3358"/><stop offset="1" stop-color="#031a3b"/></linearGradient></defs><rect width="8" height="6" fill="url(#g)"/></svg>`;
export const BLUR = `data:image/svg+xml;base64,${typeof Buffer !== "undefined" ? Buffer.from(svg).toString("base64") : btoa(svg)}`;
