import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, Zap, Globe, Clock } from "lucide-react";
import Layout, { AdSlot } from "@/components/Layout";
import { TOOLS } from "@/lib/tools";
import { getRecent } from "@/lib/recent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartToolsHub — Free Online Tools for Everyone" },
      { name: "description", content: "Discover free online tools: currency converter, unit converter, budget calculator, distance calculator, text tools. Fast, mobile-friendly, no signup." },
      { property: "og:title", content: "SmartToolsHub — Free Online Tools" },
      { property: "og:description", content: "Free everyday tools used by people across the world." },
    ],
  }),
  component: Home,
});

function Home() {
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { setRecent(getRecent()); }, []);
  const recentTools = recent.map(s => TOOLS.find(t => t.slug === s)).filter(Boolean) as typeof TOOLS;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,white_0%,transparent_60%)] opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28 text-center text-primary-foreground">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" /> 100% Free · No signup
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto">
            Smart tools for everyday life.
          </h1>
          <p className="mt-5 text-lg md:text-xl text-white/85 max-w-2xl mx-auto">
            Convert currencies, calculate budgets, measure distances, and more — all in one beautiful, blazing-fast hub.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/$slug" params={{ slug: "currency-converter" }} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-primary font-semibold hover:shadow-glow transition">
              Try Currency Converter <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#tools" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 backdrop-blur text-white font-medium hover:bg-white/25 transition">
              Browse all tools
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 mt-10">
        <AdSlot label="Top banner ad · 728x90" className="h-20 w-full" />
      </div>

      {/* Features strip */}
      <section className="max-w-7xl mx-auto px-4 mt-12 grid sm:grid-cols-3 gap-4">
        {[
          { icon: Zap, title: "Lightning fast", text: "Optimized for instant results on any device." },
          { icon: Globe, title: "Works worldwide", text: "Built for users across every country." },
          { icon: Sparkles, title: "Always free", text: "No accounts, no paywalls. Just useful tools." },
        ].map((f, i) => (
          <div key={i} className="p-5 rounded-2xl bg-card border border-border shadow-soft">
            <f.icon className="w-5 h-5 text-primary mb-3" />
            <div className="font-semibold">{f.title}</div>
            <div className="text-sm text-muted-foreground mt-1">{f.text}</div>
          </div>
        ))}
      </section>

      {recentTools.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 mt-14">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <h2 className="text-xl font-bold">Recently used</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {recentTools.map(t => (
              <Link key={t.slug} to="/$slug" params={{ slug: t.slug }} className="p-4 rounded-xl bg-card border border-border hover:border-primary/40 transition">
                <div className="text-2xl">{t.icon}</div>
                <div className="font-medium mt-2 text-sm">{t.name}</div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Popular */}
      <section className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-xl font-bold mb-4">⭐ Popular tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.filter(t => t.popular).map(t => <ToolCard key={t.slug} t={t} />)}
        </div>
      </section>

      {/* All tools */}
      <section id="tools" className="max-w-7xl mx-auto px-4 mt-14">
        <h2 className="text-2xl md:text-3xl font-bold mb-1">All tools</h2>
        <p className="text-muted-foreground mb-6">Everything you need, beautifully simple.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map(t => <ToolCard key={t.slug} t={t} />)}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 my-14">
        <AdSlot label="In-feed advertisement" className="h-28 w-full" />
      </div>
    </Layout>
  );
}

function ToolCard({ t }: { t: typeof TOOLS[number] }) {
  return (
    <Link to="/$slug" params={{ slug: t.slug }} className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-glow transition relative overflow-hidden">
      <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-gradient-hero opacity-0 group-hover:opacity-10 transition" />
      <div className="text-3xl mb-3">{t.icon}</div>
      <div className="font-semibold text-lg">{t.name}</div>
      <div className="text-sm text-muted-foreground mt-1">{t.description}</div>
      <div className="mt-4 inline-flex items-center gap-1 text-sm text-primary font-medium">
        Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
      </div>
    </Link>
  );
}
