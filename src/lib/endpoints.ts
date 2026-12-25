export type EndpointKey =
  | "search" | "search/songs" | "search/albums" | "search/artists" | "search/playlists"
  | "songs" | "songs/:id" | "songs/:id/suggestions"
  | "albums" | "artists" | "artists/:id" | "artists/:id/songs" | "artists/:id/albums"
  | "playlists";

export interface Endpoint {
  key: EndpointKey;
  group: "Search" | "Songs" | "Albums" | "Artists" | "Playlists";
  label: string;
  path: string;
  params: { name: string; placeholder: string; required?: boolean; kind: "query" | "path" }[];
  description: string;
}

export const ENDPOINTS: Endpoint[] = [
  { key: "search", group: "Search", label: "Global search", path: "/api/search", description: "Top hits across songs, albums, artists and playlists.", params: [{ name: "query", placeholder: "suzume", required: true, kind: "query" }] },
  { key: "search/songs", group: "Search", label: "Search songs", path: "/api/search/songs", description: "Paginated song search.", params: [
    { name: "query", placeholder: "suzume radwimps", required: true, kind: "query" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "limit", placeholder: "10", kind: "query" },
  ] },
  { key: "search/albums", group: "Search", label: "Search albums", path: "/api/search/albums", description: "Paginated album search.", params: [
    { name: "query", placeholder: "suzume", required: true, kind: "query" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "limit", placeholder: "10", kind: "query" },
  ] },
  { key: "search/artists", group: "Search", label: "Search artists", path: "/api/search/artists", description: "Paginated artist search.", params: [
    { name: "query", placeholder: "radwimps", required: true, kind: "query" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "limit", placeholder: "10", kind: "query" },
  ] },
  { key: "search/playlists", group: "Search", label: "Search playlists", path: "/api/search/playlists", description: "Paginated playlist search.", params: [
    { name: "query", placeholder: "anime", required: true, kind: "query" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "limit", placeholder: "10", kind: "query" },
  ] },
  { key: "songs", group: "Songs", label: "Get songs", path: "/api/songs", description: "Fetch songs by comma-separated IDs or JioSaavn song link.", params: [
    { name: "ids", placeholder: "5WXAlMNt,9BjJPi9M", kind: "query" },
    { name: "link", placeholder: "https://www.jiosaavn.com/song/…/…", kind: "query" },
  ] },
  { key: "songs/:id", group: "Songs", label: "Song by ID", path: "/api/songs/{id}", description: "Fetch a single song by its ID.", params: [
    { name: "id", placeholder: "5WXAlMNt", required: true, kind: "path" },
  ] },
  { key: "songs/:id/suggestions", group: "Songs", label: "Song suggestions", path: "/api/songs/{id}/suggestions", description: "Songs suggested for a given ID.", params: [
    { name: "id", placeholder: "5WXAlMNt", required: true, kind: "path" },
    { name: "limit", placeholder: "10", kind: "query" },
  ] },
  { key: "albums", group: "Albums", label: "Get album", path: "/api/albums", description: "Fetch an album by ID or JioSaavn album link.", params: [
    { name: "id", placeholder: "23241654", kind: "query" },
    { name: "link", placeholder: "https://www.jiosaavn.com/album/…/…", kind: "query" },
  ] },
  { key: "artists", group: "Artists", label: "Get artist", path: "/api/artists", description: "Fetch an artist by ID or JioSaavn artist link.", params: [
    { name: "id", placeholder: "459320", kind: "query" },
    { name: "link", placeholder: "https://www.jiosaavn.com/artist/…/…", kind: "query" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "songCount", placeholder: "10", kind: "query" },
    { name: "albumCount", placeholder: "10", kind: "query" },
  ] },
  { key: "artists/:id", group: "Artists", label: "Artist by ID", path: "/api/artists/{id}", description: "Artist details by ID.", params: [
    { name: "id", placeholder: "459320", required: true, kind: "path" },
  ] },
  { key: "artists/:id/songs", group: "Artists", label: "Artist songs", path: "/api/artists/{id}/songs", description: "Songs by an artist.", params: [
    { name: "id", placeholder: "459320", required: true, kind: "path" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "sortBy", placeholder: "popularity | latest | alphabetical", kind: "query" },
    { name: "sortOrder", placeholder: "asc | desc", kind: "query" },
  ] },
  { key: "artists/:id/albums", group: "Artists", label: "Artist albums", path: "/api/artists/{id}/albums", description: "Albums by an artist.", params: [
    { name: "id", placeholder: "459320", required: true, kind: "path" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "sortBy", placeholder: "popularity | latest | alphabetical", kind: "query" },
    { name: "sortOrder", placeholder: "asc | desc", kind: "query" },
  ] },
  { key: "playlists", group: "Playlists", label: "Get playlist", path: "/api/playlists", description: "Fetch a playlist by ID or JioSaavn playlist link.", params: [
    { name: "id", placeholder: "82914609", kind: "query" },
    { name: "link", placeholder: "https://www.jiosaavn.com/featured/…/…", kind: "query" },
    { name: "page", placeholder: "0", kind: "query" },
    { name: "limit", placeholder: "10", kind: "query" },
  ] },
];

export const GROUPS = ["Search", "Songs", "Albums", "Artists", "Playlists"] as const;

