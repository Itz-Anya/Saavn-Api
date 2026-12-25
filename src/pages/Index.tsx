import { Link, useNavigate } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LOGO_URL } from "@/lib/logo";
import { Brand } from "@/components/Brand";
import { CREATORS, REPO_URL } from "@/lib/creators";
import { Creators } from "@/components/Creators";
import { Icon } from "@/components/Icon";
import { FEATURES, ICONS } from "@/lib/home";

export default function Index() {
  const navigate = useNavigate();
  return (
    <div className="home min-h-screen bg-background text-foreground antialiased">
      <div className="relative mx-auto max-w-[1080px] overflow-hidden">
        <div className="relative bg-gradient-to-b from-background via-primary/5 to-primary/10 px-4 pb-6 sm:px-8">
          <header className="relative flex flex-wrap items-center gap-x-4 gap-y-3 py-5">
            <Brand />
            <nav className="order-last flex w-full gap-5 text-xs text-muted-foreground sm:order-none sm:w-auto sm:text-sm">
              <Link to="/docs" className="border-b-2 border-primary pb-1 font-semibold text-foreground">Docs</Link>
              <Link to="/playground">Playground</Link>
            </nav>
            <div className="ml-auto"><ThemeToggle /></div>
          </header>
          <img src={LOGO_URL} alt="" width={512} height={512} className="mx-auto mt-4 w-52 drop-shadow-xl md:absolute md:right-10 md:top-28 md:mt-0 md:w-96" />
          <h1 className="mt-4 text-[clamp(1.85rem,8vw,4rem)] font-extrabold leading-[1.05] tracking-tight">
            The sound<br />of JioSaavn,<br /><span className="relative text-primary">served as JSON.</span>
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link to="/playground" className="rounded-full bg-primary px-6 py-3.5 text-primary-foreground shadow-lg shadow-primary/20">&lt;/&gt;&nbsp; Try the API →</Link>
            <Link to="/docs" className="flex items-center gap-2"><Icon d={ICONS.book} /> Read the docs</Link>
          </div>
        </div>

        <section className="px-4 pt-10 sm:px-8">
          <div className="rounded-3xl bg-slate-900 p-5 text-white shadow-2xl shadow-primary/20 sm:p-8">
            <div className="flex h-12 items-end gap-1.5" aria-hidden>
              {[40, 75, 55, 100, 65, 90, 45, 80, 35, 70, 50, 95].map((h, i) => <span key={i} className="w-2 rounded-full bg-emerald-400" style={{ height: `${h}%`, animationDelay: `${i * 130}ms` }} />)}
            </div>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">Hear it before you code it.</h2>
            <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); const q = String(new FormData(e.currentTarget).get("q")).trim() || "suzume"; navigate(`/playground?e=search/songs&query=${encodeURIComponent(q)}`); }}>
              <input name="q" aria-label="Song name" placeholder="suzume" autoComplete="off" className="min-w-0 flex-1 rounded-full border border-white/10 bg-slate-800 px-5 py-3 text-base text-white" />
              <button className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-900">▶ Search</button>
            </form>
            <ul className="mt-4 divide-y divide-white/10">
              {["suzume", "suzume radwimps", "sparkle radwimps", "zenzenzense"].map((q) => (
                <li key={q}><Link to={`/playground?e=search/songs&query=${encodeURIComponent(q)}`} className="flex items-center justify-between gap-3 py-3 text-sm font-semibold hover:text-emerald-400"><span>♪ {q}</span><span className="text-emerald-400">▶</span></Link></li>
              ))}
            </ul>
            <Link to="/playground" className="mt-3 inline-block text-sm font-bold text-emerald-400">Open the Playground</Link>
          </div>
        </section>

        <section className="relative px-4 pt-12 sm:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight">Small surface. Sharp defaults.</h2>
          <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3">
            {FEATURES.map(([d, t]) => (
              <div key={t} className="rounded-2xl border border-border bg-card p-3">
                <span className="inline-block rounded-xl bg-primary/10 p-2 text-primary"><Icon d={d} /></span>
                <h3 className="mt-2 text-sm font-bold">{t}</h3>
              </div>
            ))}
          </div>
        </section>

        <Creators />

        <footer className="relative mt-12 overflow-hidden rounded-t-[2rem] bg-slate-900 px-6 pb-8 pt-10 text-sm text-slate-300">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-pink-300 to-emerald-400" aria-hidden />
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <img src={LOGO_URL} alt="" className="h-12 w-12 rounded-2xl" />
              <p className="mt-3 font-display text-xl font-bold text-white">Saavn API</p>
            </div>
            <nav aria-label="Project">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white">Project</h2>
              <ul className="mt-3 space-y-2">
                <li><Link to="/docs" className="hover:text-emerald-300">Docs</Link></li>
                <li><Link to="/playground" className="hover:text-emerald-300">Playground</Link></li>
                <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">GitHub</a></li>
                <li><a href={`${REPO_URL}/issues`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">Report an issue</a></li>
              </ul>
            </nav>
            <nav aria-label="Creators">
              <h2 className="text-xs font-bold uppercase tracking-widest text-white">Creators</h2>
              <ul className="mt-3 space-y-2 font-name">
                {CREATORS.map((c) => <li key={c.handle}><a href={`https://github.com/${c.handle}`} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300">{c.plain}</a></li>)}
              </ul>
            </nav>
          </div>
          <p className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-slate-400">© {new Date().getFullYear()} Saavn API. Music data © <a href="https://www.jiosaavn.com" className="underline">JioSaavn</a>.</p>
        </footer>
      </div>
    </div>
  );
}
