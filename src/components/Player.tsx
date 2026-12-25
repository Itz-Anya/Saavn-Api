import { useRef, useState } from "react";
import { art, sub, title, type Item } from "@/lib/media";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function Player({ track, queue, onSelect, onClose }: { track: Item; queue: Item[]; onSelect: (x: Item) => void; onClose: () => void }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const index = queue.findIndex((x) => x.id === track.id);
  const next = index >= 0 ? queue[index + 1] : null;

  return (
    <div className="player fixed inset-x-2 bottom-2 z-50 mx-auto max-w-[640px] overflow-hidden rounded-3xl border border-white/10 bg-slate-900/95 p-4 text-white shadow-2xl backdrop-blur-xl">
      <img src={art(track)} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full scale-150 object-cover opacity-20 blur-2xl" />
      <div className="relative">
        <div className="flex items-center gap-3">
          <img src={art(track)} alt="" className={`disc h-14 w-14 rounded-full object-cover ring-4 ring-emerald-400/40 ${playing ? "" : "paused"}`} />
          <div key={track.id} className="code-in min-w-0 flex-1"><b className="block truncate text-sm">{title(track)}</b><span className="block truncate text-xs text-slate-300">{sub(track)}</span></div>
          <div className={`bars ${playing ? "" : "paused"}`} aria-hidden><i /><i /><i /><i /></div>
          <button type="button" onClick={onClose} aria-label="Close player" className="p-2">✕</button>
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] tabular-nums">
          <span>{clock(time)}</span>
          <input type="range" aria-label="Seek" min={0} max={length || 1} step="0.1" value={time} onChange={(e) => { const t = Number(e.target.value); setTime(t); if (audio.current) audio.current.currentTime = t; }} className="min-w-0 flex-1 accent-emerald-400" />
          <span>{clock(length)}</span>
        </div>
        <div className="mt-2 flex items-center justify-center gap-6">
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => (audio.current?.paused ? audio.current.play() : audio.current?.pause())} className={`grid h-12 w-12 place-items-center rounded-full bg-emerald-400 text-lg text-slate-900 ${playing ? "pulse" : ""}`}>{playing ? "❚❚" : "▶"}</button>
        </div>
      </div>
      <audio
        ref={audio}
        key={track.id}
        src={track.downloadUrl.at(-1).url}
        autoPlay
        onLoadStart={() => { setTime(0); setLength(0); setPlaying(false); }}
        onDurationChange={(e) => setLength(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => next && onSelect(next)}
      />
    </div>
  );
}
