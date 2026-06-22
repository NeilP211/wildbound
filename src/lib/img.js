/**
 * Image URL helpers.
 *
 * Our photos are huge Wikimedia Commons originals (often 50-100 MP). Direct
 * upload.wikimedia.org thumbnail URLs only work for sizes Commons has already
 * rendered, so requesting an arbitrary width there 400s. The reliable way to get
 * any width is the MediaWiki endpoint:
 *   https://commons.wikimedia.org/wiki/Special:FilePath/<file>?width=N
 * which generates (and CDN-caches) the requested width on demand. We build all
 * srcs and srcsets from the stored `file` (the already-encoded Commons filename),
 * so no build-time image processing is needed and every width resolves.
 */

const FILEPATH = "https://commons.wikimedia.org/wiki/Special:FilePath/";

/**
 * Absolute URL for a Commons file at a given pixel width.
 * @param {string} file  already-encoded Commons filename, e.g. "Skogafoss.jpg"
 * @param {number} width
 * @returns {string}
 */
export function fileUrl(file, width) {
  if (!file) return "";
  return `${FILEPATH}${file}?width=${Math.round(width)}`;
}

/**
 * Responsive srcset from a Commons file.
 * @param {string} file
 * @param {number[]} widths
 * @returns {string|undefined}
 */
export function srcSet(file, widths = [480, 768, 1080, 1600]) {
  if (!file) return undefined;
  return widths.map((w) => `${fileUrl(file, w)} ${w}w`).join(", ");
}
