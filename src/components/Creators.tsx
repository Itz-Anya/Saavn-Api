import { CREATORS, REPO_URL, STACK } from "@/lib/creators";

const hide = (e: { currentTarget: HTMLImageElement }) => { e.currentTarget.style.visibility = "hidden"; };
const BUTTON = "rounded-full px-4 py-2 text-xs font-bold";

export function Creators() {
  return (
    <section className="px-4 pt-12 sm:px-8">
      <p className="text-center font-script text-xl text-primary">The Team</p>
      <h2 className="text-center text-3xl font-extrabold tracking-tight">Creators</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {CREATORS.map((c) => (
          <article key={c.handle} className="overflow-hidden rounded-2xl border border-border bg-card text-center">
            <div className="h-28 overflow-hidden bg-gradient-to-r from-emerald-300 to-pink-300">
              <img src={c.banner} alt="" loading="lazy" referrerPolicy="no-referrer" onError={hide} className="h-full w-full object-cover" />
            </div>
            <div className="px-4 pb-5">
              <div className="relative mx-auto -mt-12 h-24 w-24 overflow-hidden rounded-full border-4 border-background bg-primary">
                <span className="absolute inset-0 grid place-items-center text-3xl font-bold text-primary-foreground">{c.plain[0]}</span>
                <img src={c.img} alt={c.plain} loading="lazy" referrerPolicy="no-referrer" onError={hide} className="relative h-full w-full object-cover" />
              </div>
              <h3 className="mt-3 font-name text-2xl">{c.plain}</h3>
              <a href={`https://github.com/${c.handle}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary">@{c.handle}</a>
              <p className="mx-auto mt-3 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{c.role}</p>
              <ul className="mt-3 flex flex-wrap justify-center gap-2 text-xs">
                {c.focus.map((f) => <li key={f} className="rounded-full border border-border px-3 py-1">{f}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <a href={`https://github.com/${c.handle}`} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-primary text-primary-foreground`}>View Profile</a>
                <a href={`https://github.com/${c.handle}?tab=repositories`} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-border`}>Repositories</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-medium">
        {STACK.map((s) => <li key={s} className="rounded-full bg-muted px-3 py-1">{s}</li>)}
      </ul>

      <div className="mt-8 rounded-2xl border border-border bg-card p-5 text-center">
        <h2 className="text-lg font-extrabold">Open Source</h2>
        <p className="mt-2 text-sm text-muted-foreground">Data by <a href="https://www.jiosaavn.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary">JioSaavn</a>. Not affiliated.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-primary text-primary-foreground`}>View on GitHub</a>
          <a href={`${REPO_URL}/issues`} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-border`}>Report a bug or share an idea</a>
        </div>
        <p className="mt-3 break-all font-mono text-xs text-muted-foreground">github.com/Itz-Anya/Saavn-Api</p>
      </div>
    </section>
  );
}
