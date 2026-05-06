import { useEffect, useState } from "react";
import { ArrowRightLeft, Loader2 } from "lucide-react";

const CURRENCIES = ["USD","EUR","GBP","JPY","CNY","CAD","AUD","CHF","INR","BRL","MXN","NGN","ZAR","GNF","XOF","XAF","EGP","MAD","KES","GHS","RUB","TRY","AED","SAR","KRW","SGD","HKD","NZD","SEK","NOK","DKK","PLN","THB","IDR","PHP","MYR","VND","ARS","CLP","COP"];

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [updated, setUpdated] = useState<string>("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancel = false;
    setLoading(true); setError("");
    fetch(`https://open.er-api.com/v6/latest/${from}`)
      .then(r => r.json())
      .then(d => {
        if (cancel) return;
        if (d.result === "success" && d.rates[to]) {
          setRate(d.rates[to]);
          setUpdated(d.time_last_update_utc || "");
        } else setError("Rate unavailable");
      })
      .catch(() => !cancel && setError("Failed to load rates"))
      .finally(() => !cancel && setLoading(false));
    return () => { cancel = true; };
  }, [from, to]);

  const result = rate && amount ? (parseFloat(amount) * rate) : null;

  const swap = () => { setFrom(to); setTo(from); };

  return (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium">Amount</label>
        <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
          className="mt-2 w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary outline-none text-lg font-semibold" />
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-end">
        <div>
          <label className="text-sm font-medium">From</label>
          <select value={from} onChange={e => setFrom(e.target.value)} className="mt-2 w-full px-4 py-3 rounded-xl bg-muted border border-border outline-none">
            {CURRENCIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button onClick={swap} aria-label="Swap" className="w-11 h-11 rounded-full bg-primary/10 text-primary grid place-items-center hover:bg-primary hover:text-primary-foreground transition">
          <ArrowRightLeft className="w-4 h-4" />
        </button>
        <div>
          <label className="text-sm font-medium">To</label>
          <select value={to} onChange={e => setTo(e.target.value)} className="mt-2 w-full px-4 py-3 rounded-xl bg-muted border border-border outline-none">
            {CURRENCIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="rounded-2xl bg-gradient-hero text-primary-foreground p-6 text-center">
        {loading ? (
          <Loader2 className="w-6 h-6 animate-spin mx-auto" />
        ) : error ? (
          <div className="text-sm">{error}</div>
        ) : result !== null && (
          <>
            <div className="text-sm opacity-80">{amount} {from} =</div>
            <div className="text-3xl md:text-4xl font-bold mt-1">{result.toLocaleString(undefined, { maximumFractionDigits: 4 })} {to}</div>
            <div className="text-xs opacity-75 mt-2">1 {from} = {rate?.toFixed(4)} {to}</div>
          </>
        )}
      </div>
      {updated && <div className="text-xs text-muted-foreground text-center">Last updated: {updated}</div>}
    </div>
  );
}
