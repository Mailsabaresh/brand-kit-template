import { MARK, LOGO_COLORS, shapeMarkup } from '@/data/logo';

// Favicon, drawn from the logo mark in brand.config.js. Vector marks sit on a white badge so they read on dark tabs.
export const contentType = 'image/svg+xml';
export const size = { width: 64, height: 64 };

export default function Icon() {
  const vector = Boolean(MARK.layers);
  const pad = Math.round(Math.max(MARK.w, MARK.h) * (vector ? 0.14 : 0.08));
  const W = MARK.w + pad * 2;
  const H = MARK.h + pad * 2;
  const ink = vector ? LOGO_COLORS.secondary : LOGO_COLORS.primary;
  const bg = vector ? `<rect width="${W}" height="${H}" rx="${Math.round(W * 0.16)}" fill="${LOGO_COLORS.face}"/>` : '';
  const crisp = vector ? '' : ' shape-rendering="crispEdges"';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"${crisp}>${bg}${shapeMarkup(MARK, ink, LOGO_COLORS.face, pad, pad)}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': contentType } });
}
