import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";

const LANGUAGES: Record<string, (url: string) => string> = {
  cURL: (url) => `curl "${url}"`,
  JavaScript: (url) => `const res = await fetch("${url}");\nconst { data } = await res.json();\nconsole.log(data);`,
  Python: (url) => `import requests\n\nres = requests.get("${url}")\nprint(res.json()["data"])`,
  PHP: (url) => `<?php\n$res = file_get_contents("${url}");\nprint_r(json_decode($res, true)["data"]);`,
  Go: (url) => `res, err := http.Get("${url}")\nif err != nil {\n    log.Fatal(err)\n}\ndefer res.Body.Close()\nbody, _ := io.ReadAll(res.Body)\nfmt.Println(string(body))`,
};

export function CodeExamples({ path }: { path: string }) {
  const [language, setLanguage] = useState("cURL");
  const code = LANGUAGES[language](location.origin + path);

  return (
    <div className="overflow-hidden rounded-xl bg-slate-900 text-white">
      <div className="flex gap-1 overflow-x-auto border-b border-white/10 p-2">
        {Object.keys(LANGUAGES).map((name) => (
          <button type="button" key={name} aria-pressed={name === language} onClick={() => setLanguage(name)} className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold ${name === language ? "bg-emerald-400 text-slate-900" : "text-slate-300"}`}>{name}</button>
        ))}
      </div>
      <pre key={language} className="code-in overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-200"><code>{code}</code></pre>
      <div className="flex justify-end px-3 pb-3">
        <CopyButton text={() => code} label="Copy code" className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-bold" />
      </div>
    </div>
  );
}
