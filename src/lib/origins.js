/**
 * Common US origin airports for the flight-planning selector. The traveler's
 * choice is stored in localStorage (key "wildbound:origin") and used to build
 * pre-filled Google Flights links. Default is a sensible central hub.
 */
export const ORIGINS = [
  { code: "SFO", city: "San Francisco" },
  { code: "LAX", city: "Los Angeles" },
  { code: "SEA", city: "Seattle" },
  { code: "DEN", city: "Denver" },
  { code: "ORD", city: "Chicago" },
  { code: "DFW", city: "Dallas / Fort Worth" },
  { code: "ATL", city: "Atlanta" },
  { code: "JFK", city: "New York (JFK)" },
  { code: "EWR", city: "Newark" },
  { code: "BOS", city: "Boston" },
  { code: "IAD", city: "Washington, DC" },
  { code: "MIA", city: "Miami" },
  { code: "PHX", city: "Phoenix" },
];

export const DEFAULT_ORIGIN = "SFO";

export const ORIGIN_STORAGE_KEY = "wildbound:origin";
