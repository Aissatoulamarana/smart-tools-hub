import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SmartToolsHub" },
      { name: "description", content: "SmartToolsHub provides free, fast, and beautiful everyday tools for people around the world." },
      { property: "og:title", content: "About SmartToolsHub" },
      { property: "og:description", content: "Our mission: simple, useful tools for everyone." },
    ],
  }),
  component: () => (
    <Layout>
      <article className="max-w-3xl mx-auto px-4 py-16 prose prose-neutral dark:prose-invert">
        <h1 className="text-4xl font-bold mb-4">About SmartToolsHub</h1>
        <p className="text-muted-foreground text-lg">
          SmartToolsHub is a free, global platform of simple, useful everyday tools — currency converters,
          calculators, text utilities and more. Designed mobile-first, optimized for speed, and made for everyone.
        </p>
        <h2 className="text-2xl font-bold mt-10 mb-3">Our mission</h2>
        <p className="text-muted-foreground">
          Make essential digital tools accessible to anyone, anywhere — no signups, no paywalls.
        </p>
      </article>
    </Layout>
  ),
});
