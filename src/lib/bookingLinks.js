/**
 * bookingLinks.js
 * -----------------------------------------------------------------------------
 * Builds deep links into real booking sites with the search pre-filled. We do
 * NOT scrape or fetch live prices (against ToS, unreliable). Instead each link
 * drops the traveler straight into a working, pre-filled search on the booking
 * site, opened in a new tab.
 *
 * This module is intentionally framework-free (plain ESM) so it can run both at
 * build time (Astro frontmatter) and in the browser (the origin selector script
 * rebuilds flight links live when the traveler changes their home airport).
 *
 * URL patterns verified to load a real, pre-filled search as of June 2026:
 *   - Google Flights : https://www.google.com/travel/flights?q=Flights+to+CODE+from+CODE
 *   - Skyscanner     : https://www.skyscanner.com/transport/flights/<orig>/<dest>/
 *   - Booking.com    : https://www.booking.com/searchresults.html?ss=<query>
 *   - Airbnb         : https://www.airbnb.com/s/<query>/homes
 *   - GetYourGuide   : https://www.getyourguide.com/s/?q=<query>
 * If a pattern is ever uncertain we fall back to a clean homepage-with-query
 * link (see DECISIONS.md).
 */

const enc = (s) => encodeURIComponent(String(s ?? "").trim());

/**
 * Google Flights search, pre-filled with origin + destination IATA codes.
 * @param {string} originCode  3-letter IATA code for the traveler's home airport
 * @param {string} destCode    3-letter IATA code for the destination
 * @returns {string} absolute URL
 */
export function flightUrl(originCode, destCode) {
  const o = String(originCode || "").toUpperCase();
  const d = String(destCode || "").toUpperCase();
  if (!d) return "https://www.google.com/travel/flights";
  const q = o ? `Flights to ${d} from ${o}` : `Flights to ${d}`;
  return `https://www.google.com/travel/flights?q=${enc(q)}`;
}

/**
 * Skyscanner route page (secondary flights option). Codes are lower-cased.
 * @param {string} originCode
 * @param {string} destCode
 * @returns {string} absolute URL
 */
export function skyscannerUrl(originCode, destCode) {
  const o = String(originCode || "").toLowerCase();
  const d = String(destCode || "").toLowerCase();
  if (!o || !d) return "https://www.skyscanner.com/";
  return `https://www.skyscanner.com/transport/flights/${o}/${d}/`;
}

/**
 * Booking.com search, pre-filled with a destination/location string.
 * @param {string} query  e.g. "Banff, Alberta"
 * @returns {string} absolute URL
 */
export function hotelUrl(query) {
  if (!query) return "https://www.booking.com/";
  return `https://www.booking.com/searchresults.html?ss=${enc(query)}`;
}

/**
 * Airbnb stays search, pre-filled with a destination/location string.
 * @param {string} query
 * @returns {string} absolute URL
 */
export function airbnbUrl(query) {
  if (!query) return "https://www.airbnb.com/";
  return `https://www.airbnb.com/s/${enc(query)}/homes`;
}

/**
 * GetYourGuide experiences/tours search.
 * @param {string} query
 * @returns {string} absolute URL
 */
export function experiencesUrl(query) {
  if (!query) return "https://www.getyourguide.com/";
  return `https://www.getyourguide.com/s/?q=${enc(query)}`;
}

/**
 * Convenience: build the full set of planning links for one destination.
 * @param {{flightDest?:string, hotelQuery?:string, name?:string, experiencesQuery?:string}} dest
 * @param {string} originCode  traveler's home airport IATA code
 * @returns {{flights:string, skyscanner:string, hotels:string, airbnb:string, experiences:string}}
 */
export function buildBookingLinks(dest, originCode) {
  const hotelQ = dest.hotelQuery || dest.name || "";
  const expQ = dest.experiencesQuery || `${dest.name || hotelQ} tours`;
  return {
    flights: flightUrl(originCode, dest.flightDest),
    skyscanner: skyscannerUrl(originCode, dest.flightDest),
    hotels: hotelUrl(hotelQ),
    airbnb: airbnbUrl(hotelQ),
    experiences: experiencesUrl(expQ),
  };
}
