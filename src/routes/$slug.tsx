import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import Layout, { AdSlot } from "@/components/Layout";
import { TOOLS } from "@/lib/tools";
import { addRecent } from "@/lib/recent";
import ShareButtons from "@/components/ShareButtons";
import CurrencyConverter from "@/tools/CurrencyConverter";
import UnitConverter from "@/tools/UnitConverter";
import BudgetCalculator from "@/tools/BudgetCalculator";
import DistanceCalculator from "@/tools/DistanceCalculator";
import TextTools from "@/tools/TextTools";

const COMPONENTS: Record<string, React.ComponentType> = {
  "currency-converter": CurrencyConverter,
  "unit-converter": UnitConverter,
  "budget-calculator": BudgetCalculator,
  "distance-calculator": DistanceCalculator,
  "text-tools": TextTools,
};

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const tool = TOOLS.find(t => t.slug === params.slug);
    if (!tool) throw notFound();
    return { tool };
  },
  head: ({ loaderData }) => {
    const t = loaderData?.tool;
    if (!t) return {};
    return {
      meta: [
        { title: `${t.name} — Free Online ${t.category} Tool · SmartToolsHub` },
        { name: "description", content: `${t.description} Free, fast and easy to use online — no signup required.` },
        { name: "keywords", content: `${t.name.toLowerCase()}, free online ${t.name.toLowerCase()}, ${t.category.toLowerCase()} tool` },
        { property: "og:title", content: `${t.name} · SmartToolsHub` },
        { property: "og:description", content: t.description },
      ],
    };
  },
  component: ToolPage,
  notFoundComponent: () => (
    <Layout>
      <div className="text-center py-24">
        <h1 className="text-4xl font-bold">Tool not found</h1>
        <Link to="/" className="text-primary mt-4 inline-block">← Back to home</Link>
      </div>
    </Layout>
  ),
});

function ToolPage() {
  const { tool } = Route.useLoaderData();
  const Component = COMPONENTS[tool.slug];
  useEffect(() => { addRecent(tool.slug); }, [tool.slug]);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-sm text-muted-foreground mb-4">
          <Link to="/" className="hover:text-primary">Home</Link> / <span className="text-foreground">{tool.name}</span>
        </div>
        <div className="flex items-start gap-4 mb-8">
          <div className="text-5xl">{tool.icon}</div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{tool.name}</h1>
            <p className="text-muted-foreground mt-2">{tool.description}</p>
          </div>
        </div>

        <AdSlot label="Top advertisement" className="h-20 w-full mb-8" />

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-soft">
            {Component ? <Component /> : <p>Coming soon.</p>}
            <div className="mt-8 pt-6 border-t border-border">
              <ShareButtons title={`${tool.name} — SmartToolsHub`} />
            </div>
          </div>
          <aside className="space-y-4">
            <AdSlot label="Sidebar ad · 300x250" className="h-64 w-full" />
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="text-sm font-semibold mb-3">More tools</div>
              <div className="space-y-2">
                {TOOLS.filter(t => t.slug !== tool.slug).slice(0, 4).map(t => (
                  <Link key={t.slug} to="/$slug" params={{ slug: t.slug }} className="flex items-center gap-2 text-sm hover:text-primary">
                    <span>{t.icon}</span> {t.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <AdSlot label="Bottom advertisement" className="h-24 w-full mt-10" />
      </div>
    </Layout>
  );
}
