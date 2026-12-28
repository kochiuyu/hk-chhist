/**
 * Vertical Chinese comic speech keeps the author's wording in the data and
 * swaps only the display glyphs that stay sideways under some fonts.
 * Each mapping is one BMP character to one BMP character so column breaks
 * keep the same indices.
 */
const VERTICAL_FORMS = {
  '\u2026': '\uFE19', // … → ︙
  '\u22EF': '\uFE19', // ⋯ → ︙
  '\u2014': '\uFE31', // — → ︱
  '\u2015': '\uFE31', // ― → ︱
  '\u2E3A': '\uFE31', // ⸺ → ︱
  '\u2E3B': '\uFE31', // ⸻ → ︱
};

export const HORIZONTAL_ELLIPSIS = /[\u2026\u22EF]/;
export const VERTICAL_ELLIPSIS = '\uFE19';

export function verticalizeComicSpeech(text) {
  return [...text].map((ch) => VERTICAL_FORMS[ch] ?? ch).join('');
}

export function hasHorizontalEllipsis(text) {
  return HORIZONTAL_ELLIPSIS.test(text);
}
