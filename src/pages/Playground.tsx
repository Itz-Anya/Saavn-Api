import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ENDPOINTS, GROUPS, type EndpointKey } from "@/lib/endpoints";
import { Select } from "@/components/Select";
import { LOGO_URL } from "@/lib/logo";
import { CopyButton } from "@/components/CopyButton";
import { Player } from "@/components/Player";
import { art, isItem, sub, title, type Item } from "@/lib/media";

function sections(data: any): [string, Item[]][] {
  if (Array.isArray(data)) return [["results", data.filter(isItem)]];
  return Object.entries(data ?? {})
    .map(([k, v]: [string, any]): [string, Item[]] => {
      const list = Array.isArray(v) ? v : v?.results;
      return [k, Array.isArray(list) ? list.filter(isItem) : []];
    })
    .filter(([, list]) => list.length);
}

export default function Playground() {
  const initial = new URLSearchParams(window.location.search);
  const [active, setActive] = useState<EndpointKey>(() => ENDPOINTS.find((e) => e.key === initial.get("e"))?.key ?? "search");
  const [values, setValues] = useState<Record<string, string>>(() => {
    const found = Object.fromEntries([...initial].filter(([k]) => k !== "e"));
    return initial.has("e") ? found : { query: "suzume" };
  });
  const [result, setResult] = useState<{ json: any; status: number; ms: number; url: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [raw, setRaw] = useState(false);
  const [track, setTrack] = useState<Item | null>(null);
  const [queue, setQueue] = useState<Item[]>([]);
  const latest = useRef(0);
  const endpoint = ENDPOINTS.find((e) => e.key === active)!;

  async function run(key = active, vals = values) {
    const ep = ENDPOINTS.find((e) => e.key === key)!;
    let path = ep.path;
    const qs = new URLSearchParams();
    for (const p of ep.params) {
      const v = vals[p.name]?.trim();
      if (p.kind === "path") path = path.replace(`{${p.name}}`, encodeURIComponent(v || ""));
      else if (v) qs.set(p.name, v);
    }
    const url = qs.size ? `${path}?${qs}` : path;
    const id = ++latest.current;
    const start = performance.now();
    setBusy(true);
    let json: any, status = 0;
    try {
      const res = await fetch(url);
      status = res.status;
      json = await res.json();
    } catch (e) {
      json = { success: false, message: String(e) };
    }
    if (id !== latest.current) return;
    setResult({ json, status, url, ms: Math.round(performance.now() - start) });
    setBusy(false);
  }

  useEffect(() => { if (endpoint.params.every((p) => !p.required || values[p.name])) run(); }, []);

  function pick(key: EndpointKey, vals: Record<string, string> = {}) {
    latest.current++;
    setBusy(false);
    setActive(key);
    setValues(vals);
    setResult(null);
  }

  function open(x: Item, group: string, list: Item[]) {
    const kind = String(x.type || group).toLowerCase();
    const go = (key: EndpointKey, vals: Record<string, string>) => {
      pick(key, vals);
      run(key, vals);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    if (x.downloadUrl?.length) {
      setQueue(list.filter((s) => s.downloadUrl?.length));
      setTrack(x);
    }
    else if (kind.includes("artist")) go("artists/:id", { id: x.id });
    else if (kind.includes("album")) go("albums", { id: x.id });
    else if (kind.includes("playlist")) go("playlists", { id: x.id, limit: "30" });
    else go("songs/:id", { id: x.id });
  }

  const data = result?.json?.data;
  const hero = isItem(data) ? data : null;

  return (
    <div className="home min-h-screen bg-background text-foreground">
      <div className={`mx-auto max-w-[1080px] px-3 sm:px-6 ${track ? "pb-64" : "pb-10"}`}>
        <header className="sticky top-0 z-40 -mx-3 mb-3 flex flex-wrap items-center gap-3 bg-background/85 px-3 py-3 text-sm backdrop-blur-xl sm:-mx-6 sm:px-6">
          <Link to="/" className="mr-auto flex items-center gap-2"><img src={LOGO_URL} alt="" className="h-11 w-11" /><b>Playground</b></Link>
          <Link to="/docs">Docs</Link>
          <ThemeToggle />
        </header>

        <form onSubmit={(e) => { e.preventDefault(); run(); }} className="rounded-3xl bg-slate-900 p-4 text-white shadow-2xl shadow-primary/20 sm:p-7">
          <h1 className="text-2xl font-extrabold sm:text-3xl">Spin up a request.</h1>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {GROUPS.map((g) => (
              <button type="button" key={g} onClick={() => pick(ENDPOINTS.find((e) => e.group === g)!.key)} className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold ${endpoint.group === g ? "bg-emerald-400 text-slate-900" : "bg-white/10"}`}>{g}</button>
            ))}
          </div>
          <div className="mt-3 rounded-xl border border-white/10 bg-black/30 p-3 text-xs">
            <code className="break-all font-mono"><b className="mr-2 text-emerald-400">GET</b>{endpoint.path}</code>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Select label="Endpoint" value={active} onChange={(v) => pick(v as EndpointKey)} options={ENDPOINTS.filter((e) => e.group === endpoint.group).map((e) => [e.key, e.label])} />
            {endpoint.params.map((p) => p.name.startsWith("sort") ? (
              <Select key={p.name} label={p.name} value={values[p.name] ?? ""} onChange={(v) => setValues({ ...values, [p.name]: v })} options={[["", "Default"], ...p.placeholder.split(" | ").map((o) => [o, o])]} />
            ) : (
              <label key={p.name} className="text-xs text-slate-300">{p.name}{p.required && " *"}
                <input autoComplete="off" required={p.required} value={values[p.name] ?? ""} placeholder={p.placeholder} onChange={(e) => setValues({ ...values, [p.name]: e.target.value })} className={FIELD} />
              </label>
            ))}
          </div>
          <button disabled={busy} className="mt-4 w-full rounded-xl bg-emerald-400 px-8 py-3 text-sm font-bold text-slate-900 disabled:opacity-60 sm:w-auto">{busy ? "Loading…" : "▶ Send request"}</button>
        </form>

        {busy && (
          <div role="status" aria-label="Loading results" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: 10 }, (_, i) => <div key={i} className="animate-pulse rounded-2xl bg-muted p-2"><div className="aspect-square rounded-xl bg-accent" /><div className="mt-2 h-3 w-3/4 rounded bg-accent" /><div className="my-2 h-3 w-1/2 rounded bg-accent" /></div>)}
          </div>
        )}

        {!busy && !result && (
          <p className="mt-5 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">No results yet</p>
        )}

        {!busy && result && (
          <>
            <div className="my-4 flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-3 text-xs">
              <b className={result.json?.success ? "text-primary" : "text-destructive"}>{result.status || "Error"}</b>
              <span>{result.ms}ms</span>
              <code className="min-w-0 flex-1 basis-40 break-all text-muted-foreground">{result.url}</code>
              <CopyButton text={() => `curl "${location.origin}${result.url}"`} label="Copy cURL" className={CHIP} />
              <button onClick={() => setRaw(!raw)} className={CHIP}>{raw ? "Visual view" : "Raw JSON"}</button>
            </div>
            {raw ? (
              <pre className="max-h-[70vh] overflow-auto rounded-2xl bg-slate-900 p-4 text-[11px] text-emerald-200">{JSON.stringify(result.json, null, 2)}</pre>
            ) : !result.json?.success ? (
              <p className="rounded-2xl border border-destructive/30 p-5 text-sm">{result.json?.message || "Request failed."}</p>
            ) : (
              <>
                {hero && (
                  <div className="flex flex-col items-center gap-4 rounded-3xl bg-primary/10 p-5 text-center sm:flex-row sm:text-left">
                    <img src={art(hero)} alt="" className="h-36 w-36 rounded-2xl object-cover shadow-lg" />
                    <div className="min-w-0 break-words">
                      <div className="text-xs font-bold capitalize text-primary">{hero.type}</div>
                      <h2 className="text-2xl font-extrabold">{title(hero)}</h2>
                      <p className="line-clamp-3 text-sm text-muted-foreground">{sub(hero)}</p>
                    </div>
                  </div>
                )}
                {sections(data).map(([name, list]) => (
                  <section key={name} className="mt-6">
                    <h3 className="mb-3 font-bold capitalize">{name.replace(/([A-Z])/g, " $1")} <span className="text-xs text-muted-foreground">{list.length}</span></h3>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                      {list.map((x) => (
                        <button key={x.id} onClick={() => open(x, name, list)} className="group min-w-0 rounded-2xl border border-border bg-card p-2 text-left transition hover:-translate-y-1 hover:shadow-lg">
                          <img src={art(x)} alt="" loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
                          <b className="mt-2 block truncate text-sm">{title(x)}</b>
                          <span className="block truncate text-xs text-muted-foreground">{sub(x)}</span>
                          <span className="mt-1 block text-[11px] font-bold text-primary">{x.downloadUrl?.length ? (track?.id === x.id ? "♪ Now playing" : "▶ Play") : "Open →"}</span>
                        </button>
                      ))}
                    </div>
                  </section>
                ))}
                {!hero && !sections(data).length && <p className="p-5 text-center text-sm">No results.</p>}
              </>
            )}
          </>
        )}
      </div>

      {track && <Player track={track} queue={queue} onSelect={setTrack} onClose={() => setTrack(null)} />}
    </div>
  );
}

const FIELD = "mt-1 w-full rounded-xl border border-white/10 bg-slate-800 px-3 py-2.5 text-sm text-white";
const CHIP = "rounded-full border border-border px-3 py-1.5 font-semibold";
