import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

type Item = { id: string; name: string; amount: number };

export default function BudgetCalculator() {
  const [income, setIncome] = useState<Item[]>([{ id: "1", name: "Salary", amount: 3000 }]);
  const [expenses, setExpenses] = useState<Item[]>([
    { id: "1", name: "Rent", amount: 1000 },
    { id: "2", name: "Food", amount: 400 },
  ]);

  const totalIn = income.reduce((s, i) => s + (i.amount || 0), 0);
  const totalOut = expenses.reduce((s, i) => s + (i.amount || 0), 0);
  const balance = totalIn - totalOut;
  const max = Math.max(totalIn, totalOut, 1);

  const update = (list: Item[], setList: (v: Item[]) => void, id: string, key: keyof Item, val: string) => {
    setList(list.map(i => i.id === id ? { ...i, [key]: key === "amount" ? parseFloat(val) || 0 : val } : i));
  };
  const add = (list: Item[], setList: (v: Item[]) => void) =>
    setList([...list, { id: Date.now().toString(), name: "", amount: 0 }]);
  const remove = (list: Item[], setList: (v: Item[]) => void, id: string) =>
    setList(list.filter(i => i.id !== id));

  const Section = ({ title, items, setItems, color }: { title: string; items: Item[]; setItems: (v: Item[]) => void; color: string }) => (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">{title}</h3>
        <button onClick={() => add(items, setItems)} className={`text-xs flex items-center gap-1 px-3 py-1.5 rounded-full ${color} font-medium`}>
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map(it => (
          <div key={it.id} className="flex gap-2">
            <input value={it.name} onChange={e => update(items, setItems, it.id, "name", e.target.value)} placeholder="Name"
              className="flex-1 px-3 py-2 rounded-lg bg-muted outline-none text-sm" />
            <input type="number" value={it.amount} onChange={e => update(items, setItems, it.id, "amount", e.target.value)}
              className="w-28 px-3 py-2 rounded-lg bg-muted outline-none text-sm" />
            <button onClick={() => remove(items, setItems, it.id)} className="w-9 h-9 grid place-items-center rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        <Section title="Income" items={income} setItems={setIncome} color="bg-emerald-500/15 text-emerald-600" />
        <Section title="Expenses" items={expenses} setItems={setExpenses} color="bg-rose-500/15 text-rose-600" />
      </div>

      <div className="rounded-2xl bg-gradient-hero text-primary-foreground p-6">
        <div className="text-sm opacity-80">Balance</div>
        <div className="text-4xl font-bold mt-1">{balance.toLocaleString(undefined, { style: "currency", currency: "USD" })}</div>
        <div className="mt-5 space-y-2">
          <BarRow label="Income" value={totalIn} max={max} color="bg-emerald-400" />
          <BarRow label="Expenses" value={totalOut} max={max} color="bg-rose-400" />
        </div>
      </div>
    </div>
  );
}

function BarRow({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1 opacity-90"><span>{label}</span><span>${value.toLocaleString()}</span></div>
      <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
        <div className={`h-full ${color} transition-all`} style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}
