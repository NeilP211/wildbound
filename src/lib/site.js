/**
 * Site-wide constants + a base-path helper. The site deploys to a project
 * subpath on GitHub Pages (/wildbound), so every internal link must be built
 * with withBase() to stay correct in dev, build, and production.
 */
export const SITE = {
  name: "Wildbound",
  tagline: "Go where the map runs out of roads.",
  description:
    "A cinematic guide to the world's most breathtaking nature escapes, with one-click trip planning.",
  url: "https://neilp211.github.io/wildbound",
  author: "Wildbound",
};

const BASE = import.meta.env.BASE_URL || "/";

/**
 * Join a path onto the configured base path without doubling slashes.
 * @param {string} path e.g. "/destinations/yosemite"
 * @returns {string}
 */
export function withBase(path = "/") {
  const b = BASE.endsWith("/") ? BASE.slice(0, -1) : BASE;
  const p = path.startsWith("/") ? path : `/${path}`;
  const joined = `${b}${p}`;
  return joined === "" ? "/" : joined;
}

export const REGIONS = ["United States", "Europe", "Rest of World"];

export const REGION_META = {
  "United States": {
    id: "united-states",
    label: "United States",
    blurb:
      "From granite cathedrals to rainforest coastlines, the national parks are America at its wildest.",
  },
  Europe: {
    id: "europe",
    label: "Europe",
    blurb:
      "Alpine valleys, mirror fjords and limewater lakes, all within a short train ride of an espresso.",
  },
  "Rest of World": {
    id: "rest-of-world",
    label: "Rest of World",
    blurb:
      "The far-flung places worth the long flight: Patagonia's towers, Fiordland's rain, the Serengeti's plains.",
  },
};
