import { LOGO_URL } from "@/lib/logo";

export type Item = Record<string, any>;
export const isItem = (x: any): x is Item => !!x && typeof x === "object" && !!x.id && !!(x.name || x.title);
export const art = (x: Item) => (Array.isArray(x.image) ? x.image.at(-1)?.url : x.image) || LOGO_URL;
export const title = (x: Item) => x.name || x.title;
export const sub = (x: Item) =>
  x.artists?.primary?.map((a: Item) => a.name).join(", ") || x.primaryArtists || x.artist || x.description || x.role || x.language || "";
