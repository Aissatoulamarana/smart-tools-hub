import { useState } from "react";

const CATEGORIES = {
  Length: { km: 1000, m: 1, cm: 0.01, mi: 1609.34, yd: 0.9144, ft: 0.3048, in: 0.0254 },
  Weight: { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495, t: 1000 },
  Volume: { l: 1, ml: 0.001, gal: 3.78541, qt: 0.946353, pt: 0.473176, "fl oz": 0.0295735 },
} as const;

type Cat = keyof typeof CATEGORIES;

export default function UnitConverter() {
  const [cat, setCat] = useState<Cat>("Length");
  const units = Object.keys(CATEGORIES[cat]);
  const [from, setFrom] = useState(units[0]);
  const [to, setTo] = useState(units[1]);
  const [val, setVal] = useState("1");

  const factors = CATEGORIES[cat] as Record<string, number>;
  const result = val ? (parseFloat(val) * factors[from]) / factors[to] : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(CATEGORIES) as Cat[]).map(c => (
          <button key={c} onClick={() => { setCat(c); const u = Object.keys(CATEGORIES[c]); setFrom(u[0]); setTo(u[1]); }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat === c ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-accent"}`}>{c}</button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">From</label>
          <div className="mt-2 flex gap-2">
            <input type="number" value={val} onChange={e => setVal(e.target.value)} className="flex-1 px-4 py-3 rounded-xl bg-muted outline-none" />
            <select value={from} onChange={e => setFrom(e.target.value)} className="px-3 py-3 rounded-xl bg-muted outline-none">
              {units.map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">To</label>
          <div className="mt-2 flex gap-2">
            <input readOnly value={result.toLocaleString(undefined, { maximumFractionDigits: 6 })} className="flex-1 px-4 py-3 rounded-xl bg-primary/10 text-primary font-semibold outline-none" />
            <select value={to} onChange={e => setTo(e.target.value)} className="px-3 py-3 rounded-xl bg-muted outline-none">
              {units.map(u => <option key={u}>{u}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
