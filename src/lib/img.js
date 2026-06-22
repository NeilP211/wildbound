/**
 * Wikimedia Commons thumbnail URLs encode their width as a path segment, e.g.
 *   .../thumb/6/63/Name.jpg/1600px-Name.jpg
 * which means we can request any width by rewriting that number. We use this to
 * generate responsive srcsets (big performance + bandwidth win) without any
 * build-time image processing. Our sources are all multi-thousand-pixel
 * originals, so the requested widths never upscale.
 */

/**
 * Rewrite a Commons thumbnail URL to a different pixel width.
 * @param {string} url
 * @param {number} width
 * @returns {string}
 */
export function commonsResize(url, width) {
  if (!url) return url;
  return url.replace(/\/(\d+)px-/, `/${Math.round(width)}px-`);
}

/**
 * Build a responsive srcset string from a Commons thumbnail URL.
 * @param {string} url
 * @param {number[]} widths
 * @returns {string}
 */
export function srcSet(url, widths = [480, 768, 1080, 1600]) {
  if (!url || !/\/\d+px-/.test(url)) return undefined;
  return widths.map((w) => `${commonsResize(url, w)} ${w}w`).join(", ");
}
