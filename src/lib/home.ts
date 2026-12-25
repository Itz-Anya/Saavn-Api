export const ICONS = {
  book: "M12 6c-2-2-5-2-9-1v13c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zv13",
  head: "M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z",
  globe: "M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18",
  star: "m12 3 3 6 6 1-4.5 4 1 6-5.500-3-5.500 3 1-6L3 10l6-1z",
  bolt: "M13 2 5 13h6l-1 9 8-12h-6z",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  chart: "M5 20v-6M12 20V4M19 20v-10",
  key: "M3 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0M11 12h10v4M17 12v3",
  note: "M9 18V5l11-2v13M9 18a3 2 0 1 1-6 0 3 2 0 0 1 6 0M20 16a3 2 0 1 1-6 0 3 2 0 0 1 6 0",
  check: "M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0m5 0 3 3 5-6",
  shield: "M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6zm-4 9 3 3 5-6",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6",
  link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1m2 4a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
};

export const FEATURES = [
  [ICONS.bolt, "Edge-cached", "GETs send Cache-Control with stale-while-revalidate for fast repeat hits."],
  [ICONS.chart, "Decrypted URLs", "Media URLs are decrypted server-side, so you get direct CDN links."],
  [ICONS.key, "No API keys", "Public, CORS-open endpoints. Drop the URL into your app."],
  [ICONS.note, "Mumbai origin", "Requests run near Mumbai for the Indian catalogue."],
  [ICONS.check, "Typed responses", "Consistent success and data envelope on every endpoint."],
  [ICONS.shield, "Zero config", "Deploy to Vercel or Cloudflare Workers. Fork, push, done."],
];
