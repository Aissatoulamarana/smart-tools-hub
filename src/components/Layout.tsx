import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Moon, Sun, Sparkles, Menu, X } from "lucide-react";
import { TOOLS } from "@/lib/tools";

function useDarkMode() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  return { dark, toggle };
}

export function AdSlot({ label = "Advertisement", className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 text-xs text-muted-foreground ${className}`}>
      {label}
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { dark, toggle } = useDarkMode();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  const matches = q.length > 0
    ? TOOLS.filter(t => t.name.toLowerCase().includes(q.toLowerCase()) || t.description.toLowerCase().includes(q.toLowerCase())).slice(0, 5)
    : [];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg shrink-0">
            <span className="w-8 h-8 rounded-lg bg-gradient-hero grid place-items-center text-primary-foreground">
              <Sparkles className="w-4 h-4" />
            </span>
            <span>SmartTools<span className="text-primary">Hub</span></span>
          </Link>

          <div className="hidden md:flex relative flex-1 max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tools..."
              className="w-full pl-10 pr-4 h-10 rounded-full bg-muted border border-transparent focus:border-ring focus:bg-card outline-none text-sm transition"
            />
            {matches.length > 0 && (
              <div className="absolute top-12 left-0 right-0 bg-popover border border-border rounded-xl shadow-soft overflow-hidden">
                {matches.map(t => (
                  <button
                    key={t.slug}
                    onClick={() => { setQ(""); navigate({ to: "/$slug", params: { slug: t.slug } }); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-accent text-left text-sm"
                  >
                    <span className="text-lg">{t.icon}</span>
                    <span className="font-medium">{t.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link to="/" className={`px-3 py-1.5 rounded-lg hover:bg-accent ${path === "/" ? "text-primary font-medium" : ""}`}>Home</Link>
            <Link to="/about" className="px-3 py-1.5 rounded-lg hover:bg-accent">About</Link>
          </nav>

          <button onClick={toggle} aria-label="Toggle theme" className="w-9 h-9 grid place-items-center rounded-lg hover:bg-accent">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setOpen(!open)} className="md:hidden w-9 h-9 grid place-items-center rounded-lg hover:bg-accent" aria-label="Menu">
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-border p-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search tools..."
                className="w-full pl-10 pr-4 h-10 rounded-full bg-muted outline-none text-sm"
              />
            </div>
            {matches.map(t => (
              <Link key={t.slug} to="/$slug" params={{ slug: t.slug }} onClick={() => setOpen(false)} className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent">
                <span>{t.icon}</span><span className="text-sm">{t.name}</span>
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 py-10 grid gap-6 md:grid-cols-3 text-sm">
          <div>
            <div className="font-display font-bold text-base mb-2">SmartToolsHub</div>
            <p className="text-muted-foreground">Free, fast, beautiful everyday tools for everyone, everywhere.</p>
          </div>
          <div>
            <div className="font-medium mb-2">Popular Tools</div>
            <ul className="space-y-1 text-muted-foreground">
              {TOOLS.filter(t => t.popular).map(t => (
                <li key={t.slug}><Link to="/$slug" params={{ slug: t.slug }} className="hover:text-primary">{t.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-medium mb-2">Company</div>
            <ul className="space-y-1 text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary">About</Link></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-muted-foreground pb-6">© {new Date().getFullYear()} SmartToolsHub. All rights reserved.</div>
      </footer>
    </div>
  );
}
