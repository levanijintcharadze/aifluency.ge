/**
 * გაზიარების სურათის (Open Graph, 1200×630) SVG შაბლონი.
 * სუფთა ფუნქციაა: ტექსტს FiraGO-ს სიმბოლოების სიგანით ზომავს და ხაზებად ყოფს.
 */

export interface OgContent {
  title: string;
  kicker: string;
  description?: string;
}

export interface FontMetrics {
  upm: number;
  widths: Record<string, number>;
}

export interface OgMetrics {
  regular: FontMetrics;
  bold: FontMetrics;
}

const W = 1200;
const H = 630;
const PAD = 88;
const MAX_TEXT_W = W - PAD * 2;

const LOGO_PATH = 'M29.85 5.34 29.64 4.44 29.44 3.86 29.17 3.31 28.68 2.53 28.08 1.83 27.38 1.23 26.87 0.89 26.33 0.60 25.47 0.27 24.57 0.07 23.65 0.00 5.95 0.01 5.04 0.12 4.15 0.37 3.31 0.74 2.53 1.23 2.06 1.62 1.62 2.06 1.06 2.78 0.74 3.31 0.48 3.86 0.19 4.74 0.07 5.34 0.01 5.95 0.01 23.96 0.12 24.87 0.37 25.76 0.74 26.60 1.23 27.38 1.83 28.08 2.29 28.49 3.04 29.02 3.86 29.44 4.44 29.64 5.34 29.85 5.95 29.91 7.49 29.91 9.39 29.29 10.70 28.79 12.60 27.97 13.81 27.38 15.56 26.42 16.68 25.73 17.76 25.00 18.80 24.23 19.80 23.42 20.77 22.58 21.69 21.69 23.00 20.29 24.23 18.80 25.00 17.76 25.73 16.68 26.42 15.56 27.38 13.81 27.97 12.60 28.79 10.70 29.52 8.72 29.91 7.49 29.91 5.95ZM63.93 5.34 63.73 4.44 63.40 3.58 62.94 2.78 62.38 2.06 61.71 1.42 60.96 0.89 60.42 0.60 59.85 0.37 58.96 0.12 58.35 0.03 57.74 0.00 40.04 0.01 39.43 0.07 38.83 0.19 38.24 0.37 37.67 0.60 37.13 0.89 36.38 1.42 35.92 1.83 35.51 2.29 35.14 2.78 34.83 3.31 34.56 3.86 34.27 4.74 34.15 5.34 34.09 5.95 34.09 7.49 34.48 8.72 34.96 10.05 35.75 11.98 36.62 13.81 37.25 14.99 37.92 16.13 39.00 17.76 40.17 19.31 41.42 20.77 42.31 21.69 43.23 22.58 44.69 23.83 45.71 24.62 46.77 25.37 47.87 26.08 49.01 26.75 50.79 27.68 52.02 28.25 53.30 28.79 54.61 29.29 56.51 29.91 58.05 29.91 58.96 29.79 59.85 29.55 60.42 29.31 60.96 29.02 61.71 28.49 62.17 28.08 62.58 27.62 63.11 26.87 63.52 26.05 63.81 25.17 63.93 24.57 64.00 23.65 64.00 6.26ZM6.26 34.09 5.34 34.15 4.74 34.27 4.15 34.45 3.31 34.83 2.78 35.14 2.29 35.51 1.62 36.14 1.23 36.62 0.89 37.13 0.48 37.95 0.27 38.53 0.12 39.13 0.03 39.73 0.00 40.35 0.01 58.05 0.12 58.96 0.37 59.85 0.74 60.69 1.23 61.47 1.83 62.17 2.29 62.58 2.78 62.94 3.31 63.26 3.86 63.52 4.44 63.73 5.34 63.93 5.95 63.99 23.96 63.99 24.87 63.88 25.76 63.63 26.60 63.26 27.38 62.77 28.08 62.17 28.68 61.47 29.02 60.96 29.44 60.14 29.64 59.56 29.85 58.66 29.91 58.05 29.91 56.51 29.29 54.61 28.79 53.30 28.25 52.02 27.68 50.79 27.07 49.59 26.08 47.87 25.37 46.77 24.62 45.71 23.83 44.69 22.58 43.23 21.69 42.31 20.77 41.42 19.80 40.58 18.80 39.77 17.76 39.00 16.68 38.27 14.99 37.25 13.81 36.62 12.60 36.03 10.70 35.21 9.39 34.71 7.49 34.09ZM63.93 39.43 63.81 38.83 63.63 38.24 63.40 37.67 63.11 37.13 62.77 36.62 62.38 36.14 61.94 35.71 61.47 35.32 60.96 34.98 60.42 34.69 59.85 34.45 59.26 34.27 58.66 34.15 58.05 34.09 56.51 34.09 54.61 34.71 53.30 35.21 51.40 36.03 50.19 36.62 49.01 37.25 47.32 38.27 46.24 39.00 45.20 39.77 43.71 41.00 42.77 41.86 41.42 43.23 40.17 44.69 39.00 46.24 37.92 47.87 36.93 49.59 36.03 51.40 35.47 52.66 34.96 53.95 34.48 55.28 34.09 56.51 34.09 58.05 34.15 58.66 34.27 59.26 34.45 59.85 34.69 60.42 34.98 60.96 35.32 61.47 35.92 62.17 36.38 62.58 36.87 62.94 37.40 63.26 37.95 63.52 38.53 63.73 39.43 63.93 40.04 63.99 58.05 63.99 58.96 63.88 59.85 63.63 60.69 63.26 61.47 62.77 61.94 62.38 62.38 61.94 62.77 61.47 63.11 60.96 63.40 60.42 63.63 59.85 63.88 58.96 63.97 58.35 64.00 57.74 64.00 40.35Z';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function measure(text: string, font: FontMetrics, size: number): number {
  const fallback = font.widths['ა'] ?? font.upm * 0.6;
  let units = 0;
  for (const ch of text) units += font.widths[ch] ?? fallback;
  return (units / font.upm) * size;
}

/** ტექსტს სიტყვებად ყოფს და maxWidth-ში ატევს. თუ ხაზები არ ეყო, ბოლოს „…“ ემატება. */
function wrap(text: string, font: FontMetrics, size: number, maxWidth: number, maxLines: number) {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  let overflow = false;

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (measure(candidate, font, size) <= maxWidth || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) {
        overflow = true;
        break;
      }
    }
  }
  if (!overflow && line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    overflow = true;
  }
  if (overflow) {
    let last = lines[maxLines - 1];
    while (last.length > 1 && measure(`${last}…`, font, size) > maxWidth) {
      last = last.slice(0, -1).trimEnd();
    }
    lines[maxLines - 1] = `${last}…`;
  }
  return { lines, overflow };
}

/** სათაურისთვის ყველაზე დიდ ზომას არჩევს, რომლითაც ტექსტი 3 ხაზში ეტევა. */
function fitTitle(title: string, bold: FontMetrics) {
  for (const size of [72, 64, 58, 52, 46]) {
    const result = wrap(title, bold, size, MAX_TEXT_W, 3);
    if (!result.overflow) return { size, lines: result.lines };
  }
  return { size: 46, lines: wrap(title, bold, 46, MAX_TEXT_W, 3).lines };
}

export function buildOgSvg(content: OgContent, metrics: OgMetrics): string {
  const title = fitTitle(content.title, metrics.bold);
  const titleLineH = Math.round(title.size * 1.22);
  const titleTop = 268;
  const titleBottom = titleTop + titleLineH * (title.lines.length - 1);

  const descSize = 30;
  const descLines =
    content.description && title.lines.length <= 2
      ? wrap(content.description, metrics.regular, descSize, MAX_TEXT_W, title.lines.length === 1 ? 3 : 2).lines
      : [];
  const descTop = titleBottom + 64;

  const titleText = title.lines
    .map((l, i) => `<tspan x="${PAD}" y="${titleTop + i * titleLineH}">${escapeXml(l)}</tspan>`)
    .join('');
  const descText = descLines
    .map((l, i) => `<tspan x="${PAD}" y="${descTop + i * 44}">${escapeXml(l)}</tspan>`)
    .join('');

  // მქრქალი მინის ბარათი ფერად ფონზე: ბარათი თეთრია 60%-ით, კიდე ღია, ჩრდილი რბილი
  const card = { x: 40, y: 40, w: W - 80, h: H - 80, r: 40 };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="blobPrimary" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#7E1F3A" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#7E1F3A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="blobSaffron" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#E3A62F" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#E3A62F" stop-opacity="0"/>
    </radialGradient>
    <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="22"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="#F8EEEA"/>
  <ellipse cx="80" cy="40" rx="560" ry="420" fill="url(#blobPrimary)"/>
  <ellipse cx="1160" cy="580" rx="520" ry="400" fill="url(#blobSaffron)"/>
  <rect x="${card.x}" y="${card.y + 18}" width="${card.w}" height="${card.h}" rx="${card.r}" fill="#2A1418" opacity="0.1" filter="url(#cardShadow)"/>
  <rect x="${card.x}" y="${card.y}" width="${card.w}" height="${card.h}" rx="${card.r}" fill="#FFFFFF" fill-opacity="0.6" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2"/>
  <g transform="translate(${PAD} 72) scale(1)">
    <path fill="#7E1F3A" d="${LOGO_PATH}"/>
  </g>
  <text x="${PAD + 84}" y="116" font-family="FiraGO" font-weight="700" font-size="34" fill="#2A1418">AI Fluency</text>
  <text x="${PAD}" y="${titleTop - title.size - 18}" font-family="FiraGO" font-weight="700" font-size="26" fill="#6E5558">${escapeXml(content.kicker)}</text>
  <text font-family="FiraGO" font-weight="700" font-size="${title.size}" fill="#2A1418">${titleText}</text>
  <text font-family="FiraGO" font-weight="400" font-size="${descSize}" fill="#6E5558">${descText}</text>
  <text x="${PAD}" y="556" font-family="FiraGO" font-weight="400" font-size="26" fill="#6E5558">aifluency.ge</text>
</svg>`;
}
