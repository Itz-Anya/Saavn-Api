import { useState } from "react";
import { Link } from "react-router-dom";
import { CodeExamples } from "@/components/CodeExamples";
import { CopyButton } from "@/components/CopyButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LOGO_URL } from "@/lib/logo";

type Param = { name: string; required?: boolean; type?: string; desc?: string };
type EP = { method: string; path: string; desc: string; params?: Param[]; example?: string };
type Section = { id: string; title: string; blurb: string; endpoints: EP[] };

const SECTIONS: Section[] = [
  {
    id: "search", title: "Search",
    blurb: "Query JioSaavn's catalogue. Results mirror JioSaavn's own ranking; add artist or album for specificity.",
    endpoints: [
      { method: "GET", path: "/api/search", desc: "Global top results across every entity type.", params: [{ name: "query", required: true, type: "string", desc: "Search term" }], example: "/api/search?query=suzume" },
      { method: "GET", path: "/api/search/songs", desc: "Paginated song search.", params: [
        { name: "query", required: true, type: "string" }, { name: "page", type: "number" }, { name: "limit", type: "number" },
      ], example: "/api/search/songs?query=suzume%20radwimps&limit=20" },
      { method: "GET", path: "/api/search/albums", desc: "Paginated album search.", params: [
        { name: "query", required: true, type: "string" }, { name: "page", type: "number" }, { name: "limit", type: "number" },
      ], example: "/api/search/albums?query=suzume" },
      { method: "GET", path: "/api/search/artists", desc: "Paginated artist search.", params: [
        { name: "query", required: true, type: "string" }, { name: "page", type: "number" }, { name: "limit", type: "number" },
      ], example: "/api/search/artists?query=radwimps" },
      { method: "GET", path: "/api/search/playlists", desc: "Paginated playlist search.", params: [
        { name: "query", required: true, type: "string" }, { name: "page", type: "number" }, { name: "limit", type: "number" },
      ], example: "/api/search/playlists?query=anime" },
    ],
  },
  {
    id: "songs", title: "Songs",
    blurb: "Fetch songs with decrypted download URLs and rich metadata.",
    endpoints: [
      { method: "GET", path: "/api/songs", desc: "Fetch songs by IDs or link.", params: [
        { name: "ids", type: "string", desc: "Comma-separated song IDs" }, { name: "link", type: "url", desc: "JioSaavn song URL" },
      ], example: "/api/songs?ids=5WXAlMNt,9BjJPi9M" },
      { method: "GET", path: "/api/songs/{id}", desc: "Song by ID.", params: [{ name: "id", required: true, type: "string" }], example: "/api/songs/5WXAlMNt" },
      { method: "GET", path: "/api/songs/{id}/suggestions", desc: "Suggested songs for a given ID.", params: [{ name: "id", required: true, type: "string" }, { name: "limit", type: "number" }], example: "/api/songs/5WXAlMNt/suggestions?limit=10" },
    ],
  },
  { id: "albums", title: "Albums", blurb: "Full album metadata with track lists.", endpoints: [
    { method: "GET", path: "/api/albums", desc: "Album by ID or JioSaavn album link.", params: [{ name: "id", type: "string" }, { name: "link", type: "url" }], example: "/api/albums?id=23241654" },
  ] },
  { id: "artists", title: "Artists", blurb: "Artist profiles, discography and top songs.", endpoints: [
    { method: "GET", path: "/api/artists", desc: "Artist by ID or link.", params: [
      { name: "id", type: "string" }, { name: "link", type: "url" },
      { name: "page", type: "number" }, { name: "songCount", type: "number" }, { name: "albumCount", type: "number" },
      { name: "sortBy", type: "enum", desc: "popularity | latest | alphabetical" },
      { name: "sortOrder", type: "enum", desc: "asc | desc" },
    ], example: "/api/artists?id=459320" },
    { method: "GET", path: "/api/artists/{id}", desc: "Artist by ID.", params: [{ name: "id", required: true, type: "string" }] },
    { method: "GET", path: "/api/artists/{id}/songs", desc: "Songs by an artist.", params: [
      { name: "id", required: true, type: "string" }, { name: "page", type: "number" },
      { name: "sortBy", type: "enum" }, { name: "sortOrder", type: "enum" },
    ] },
    { method: "GET", path: "/api/artists/{id}/albums", desc: "Albums by an artist.", params: [
      { name: "id", required: true, type: "string" }, { name: "page", type: "number" },
      { name: "sortBy", type: "enum" }, { name: "sortOrder", type: "enum" },
    ] },
  ] },
  { id: "playlists", title: "Playlists", blurb: "JioSaavn-curated and user playlists with full track lists.", endpoints: [
    { method: "GET", path: "/api/playlists", desc: "Playlist by ID or JioSaavn link.", params: [
      { name: "id", type: "string" }, { name: "link", type: "url" },
      { name: "page", type: "number" }, { name: "limit", type: "number" },
    ], example: "/api/playlists?id=82914609" },
  ] },
];

export default function Docs() {
  const [filter, setFilter] = useState("");
  const q = filter.trim().toLowerCase();
  const shown = SECTIONS.map((s) => ({ ...s, endpoints: s.endpoints.filter((e) => `${s.title} ${e.path} ${e.desc}`.toLowerCase().includes(q)) })).filter((s) => s.endpoints.length);
  return (
    <div className="home min-h-screen bg-background text-foreground antialiased">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <img src={LOGO_URL} alt="" width={40} height={40} className="h-11 w-11 shrink-0" />
            <div className="min-w-0">
              <div className="font-display text-base font-semibold leading-none sm:text-lg">saavn/api</div>
              <div className="mt-1 font-mono text-[11px] text-muted-foreground sm:text-xs">documentation</div>
            </div>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/playground" className="text-xs font-semibold text-primary">Playground</Link>
            <Link to="/" className="font-mono text-[11px] text-muted-foreground transition hover:text-foreground sm:text-xs">Home</Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid gap-6 lg:gap-12 [&>*]:min-w-0 lg:grid-cols-[220px_1fr]">
          <aside className="sticky top-16 z-30 -mx-4 bg-background/95 px-4 py-2 lg:mx-0 lg:p-0 lg:sticky lg:top-24 lg:self-start">
                        <nav className="flex gap-1 overflow-x-auto whitespace-nowrap lg:block lg:space-y-1">
              {SECTIONS.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-accent/60 hover:text-foreground">
                  {s.title}
                </a>
              ))}
              <a href="#envelope" className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-accent/60 hover:text-foreground">Response envelope</a>
              <a href="#errors" className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-accent/60 hover:text-foreground">Errors</a>
            </nav>
          </aside>

          <main className="min-w-0">
            <div className="mb-10 rounded-3xl bg-slate-900 p-5 text-white sm:p-8">
                            <h1 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">API documentation</h1>
              <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter endpoints, e.g. artist" aria-label="Filter endpoints" autoComplete="off" className="mt-5 w-full max-w-md rounded-xl bg-white/10 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-emerald-400" />
            </div>

            <section id="envelope" className="mb-16">
              <h2 className="font-display text-2xl font-semibold tracking-tight">Response envelope</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <Code title="Success">{`{\n  "success": true,\n  "data": { … },\n  "credits": { … }\n}`}</Code>
                <Code title="Failure">{`{\n  "success": false,\n  "message": "…",\n  "credits": { … }\n}`}</Code>
              </div>
            </section>

            {!shown.length && <p className="mb-10 text-sm">No endpoint matches.</p>}
            {shown.map((s) => (
              <section id={s.id} key={s.id} className="mb-16 scroll-mt-32">
                <div className="mb-6 border-l-2 border-primary pl-4">
                  <h2 className="font-display text-2xl font-semibold tracking-tight">{s.title}</h2>
                </div>
                <div className="space-y-3">
                  {s.endpoints.map((e) => <EndpointCard key={e.path + e.method} ep={e} />)}
                </div>
              </section>
            ))}

            <section id="errors" className="mb-16 scroll-mt-32">
              <div className="mb-6 border-l-2 border-primary pl-4">
                <h2 className="font-display text-2xl font-semibold tracking-tight">Errors</h2>
              </div>
              <div className="overflow-hidden rounded-xl border border-border">
                {[
                  ["400", "Bad request: missing or invalid parameter"],
                  ["404", "Resource not found on JioSaavn"],
                  ["500", "Upstream or server error"],
                ].map(([code, msg]) => (
                  <div key={code} className="flex items-center gap-3 border-b border-border/60 bg-card/40 px-5 py-3 last:border-0">
                    <span className="rounded bg-destructive/15 px-2 py-0.5 font-mono text-xs font-semibold text-destructive">{code}</span>
                    <span className="text-sm text-muted-foreground">{msg}</span>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>

      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center font-mono text-[11px] text-muted-foreground">
          <div>© {new Date().getFullYear()} Anya &amp; Murali · saavn/api</div>
          <div className="mt-2">
            All music &amp; data belong to <a href="https://www.jiosaavn.com" target="_blank" rel="noreferrer noopener" className="underline underline-offset-4 hover:text-foreground">JioSaavn</a> ·
            
          </div>
        </div>
      </footer>
    </div>
  );
}

const SAMPLES: Record<string, string> = { query: "suzume", id: "5WXAlMNt", ids: "5WXAlMNt" };

function samplePath(ep: EP) {
  const id = ep.path.includes("artists") ? "459320" : SAMPLES.id;
  const query = (ep.params ?? [])
    .filter((p) => p.required && !ep.path.includes(`{${p.name}}`))
    .map((p) => `${p.name}=${SAMPLES[p.name] ?? ""}`)
    .join("&");
  return ep.path.replace("{id}", id) + (query ? `?${query}` : "");
}

function EndpointCard({ ep }: { ep: EP }) {
  const sample = ep.example ?? samplePath(ep);
  const key = ep.path.replace("/api/", "").replace("{id}", ":id");
  const query = ep.example?.split("?")[1];
  return (
    <details className="group overflow-hidden rounded-2xl border border-border bg-card">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4">
        <span className="rounded-lg bg-primary/15 px-2 py-1 font-mono text-[11px] font-bold text-primary">{ep.method}</span>
        <span className="min-w-0 flex-1"><code className="block break-all font-mono text-sm font-semibold">{ep.path}</code></span>
        <span className="text-xl text-primary transition group-open:rotate-45">+</span>
      </summary>
      <div className="space-y-3 border-t border-border p-4">
        {ep.params?.map((p) => (
          <div key={p.name} className="flex flex-wrap items-center gap-2 text-xs">
            <code className="font-mono text-sm font-semibold">{p.name}</code>
            <span className="rounded-full bg-muted px-2 py-0.5">{p.type || "string"}</span>
            {p.required && <span className="font-bold text-primary">required</span>}
          </div>
        ))}
        <CodeExamples path={sample} />
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <Link to={`/playground?e=${key}${query ? `&${query}` : ""}`} className="rounded-full bg-primary px-4 py-2 text-primary-foreground">Try it →</Link>
          <CopyButton text={() => location.origin + sample} label="Copy URL" className="rounded-full border border-border px-4 py-2" />
        </div>
      </div>
    </details>
  );
}

function Code({ title, children }: { title: string; children: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card/40">
      <div className="border-b border-border/60 bg-background/40 px-4 py-2 font-mono text-xs text-muted-foreground">{title}</div>
      <pre className="overflow-auto p-4 font-mono text-xs leading-relaxed"><code>{children}</code></pre>
    </div>
  );
}
