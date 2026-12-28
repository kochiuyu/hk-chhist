/**
 * Vertical Chinese comic speech keeps the author's wording in the data.
 * Ellipsis is drawn as SVG dots because consecutive U+FE19 glyphs leave a
 * blank cell in Chromium, U+2026 rotation depends on the fallback font, and
 * U+22EE stays horizontal under mixed text orientation.
 * Dashes still swap to the vertical presentation form. Column breaks use
 * the original source indices, so `……` stays two characters in the data.
 */
const DASH_FORMS = {
  '\u2014': '\uFE31', // — → ︱
  '\u2015': '\uFE31', // ― → ︱
  '\u2E3A': '\uFE31', // ⸺ → ︱
  '\u2E3B': '\uFE31', // ⸻ → ︱
};

const ELLIPSIS_RUN = /\u2026{1,2}|\u22EF{1,2}/g;

export const HORIZONTAL_ELLIPSIS = /[\u2026\u22EF]/;
export const VERTICAL_DASH = '\uFE31';

function verticalizeDashes(text) {
  return [...text].map((ch) => DASH_FORMS[ch] ?? ch).join('');
}

export function verticalizeComicSpeech(text) {
  return verticalizeDashes(text);
}

/**
 * @param {string} text
 * @returns {{ type: 'text' | 'ellipsis', value: string, dots?: number }[]}
 */
export function splitVerticalComicSpeech(text) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(ELLIPSIS_RUN)) {
    if (match.index > last) {
      parts.push({ type: 'text', value: verticalizeDashes(text.slice(last, match.index)) });
    }
    const value = match[0];
    parts.push({ type: 'ellipsis', value, dots: [...value].length * 3 });
    last = match.index + value.length;
  }
  if (last < text.length) {
    parts.push({ type: 'text', value: verticalizeDashes(text.slice(last)) });
  }
  return parts;
}

export function hasHorizontalEllipsis(text) {
  return HORIZONTAL_ELLIPSIS.test(text);
}
