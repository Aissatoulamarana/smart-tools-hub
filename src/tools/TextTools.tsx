import { useState } from "react";

export default function TextTools() {
  const [text, setText] = useState("Type or paste your text here to see live statistics.");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, "").length;
  const sentences = text.split(/[.!?]+/).filter(s => s.trim()).length;
  const lines = text.split(/\n/).length;

  const transform = (fn: (s: string) => string) => setText(fn(text));

  return (
    <div className="space-y-5">
      <textarea value={text} onChange={e => setText(e.target.value)} rows={8}
        className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary outline-none resize-y" />
      <div className="flex flex-wrap gap-2">
        <button onClick={() => transform(s => s.toUpperCase())} className="px-4 py-2 rounded-full bg-muted hover:bg-accent text-sm font-medium">UPPERCASE</button>
        <button onClick={() => transform(s => s.toLowerCase())} className="px-4 py-2 rounded-full bg-muted hover:bg-accent text-sm font-medium">lowercase</button>
        <button onClick={() => transform(s => s.replace(/\b\w/g, c => c.toUpperCase()))} className="px-4 py-2 rounded-full bg-muted hover:bg-accent text-sm font-medium">Title Case</button>
        <button onClick={() => transform(s => s.split("").reverse().join(""))} className="px-4 py-2 rounded-full bg-muted hover:bg-accent text-sm font-medium">Reverse</button>
        <button onClick={() => navigator.clipboard.writeText(text)} className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium">Copy</button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <Stat label="Words" v={words} />
        <Stat label="Characters" v={chars} />
        <Stat label="No spaces" v={charsNoSpace} />
        <Stat label="Sentences" v={sentences} />
        <Stat label="Lines" v={lines} />
      </div>
    </div>
  );
}

function Stat({ label, v }: { label: string; v: number }) {
  return (
    <div className="rounded-xl bg-card border border-border p-4 text-center">
      <div className="text-2xl font-bold text-primary">{v}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
