import { useState } from "react";
import { Loader2 } from "lucide-react";

async function geocode(city: string) {
  const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json&limit=1`);
  const d = await r.json();
  if (!d[0]) throw new Error(`City not found: ${city}`);
  return { lat: parseFloat(d[0].lat), lon: parseFloat(d[0].lon), name: d[0].display_name };
}

function haversine(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const R = 6371;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export default function DistanceCalculator() {
  const [a, setA] = useState("Paris");
  const [b, setB] = useState("New York");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<{ km: number; mi: number; cost: number; a: string; b: string } | null>(null);

  const calc = async () => {
    setLoading(true); setErr(""); setRes(null);
    try {
      const [pa, pb] = await Promise.all([geocode(a), geocode(b)]);
      const km = haversine(pa, pb);
      setRes({ km, mi: km * 0.621371, cost: km * 0.15, a: pa.name, b: pb.name });
    } catch (e) { setErr(e instanceof Error ? e.message : "Error"); }
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">From city</label>
          <input value={a} onChange={e => setA(e.target.value)} className="mt-2 w-full px-4 py-3 rounded-xl bg-muted outline-none" />
        </div>
        <div>
          <label className="text-sm font-medium">To city</label>
          <input value={b} onChange={e => setB(e.target.value)} className="mt-2 w-full px-4 py-3 rounded-xl bg-muted outline-none" />
        </div>
      </div>
      <button onClick={calc} disabled={loading} className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:shadow-glow transition disabled:opacity-50">
        {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : "Calculate distance"}
      </button>
      {err && <div className="text-sm text-destructive">{err}</div>}
      {res && (
        <div className="rounded-2xl bg-gradient-hero text-primary-foreground p-6 space-y-3">
          <div className="text-sm opacity-80 line-clamp-1">{res.a} → {res.b}</div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <Stat label="Kilometers" v={res.km.toFixed(0)} />
            <Stat label="Miles" v={res.mi.toFixed(0)} />
            <Stat label="Est. fuel cost" v={`$${res.cost.toFixed(0)}`} />
          </div>
        </div>
      )}
      <p className="text-xs text-muted-foreground">Distances are great-circle (straight-line). Fuel estimate based on $0.15/km.</p>
    </div>
  );
}

function Stat({ label, v }: { label: string; v: string }) {
  return (
    <div className="bg-white/15 backdrop-blur rounded-xl py-3">
      <div className="text-2xl font-bold">{v}</div>
      <div className="text-xs opacity-80 mt-0.5">{label}</div>
    </div>
  );
}
