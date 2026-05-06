import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import Layout from "@/components/Layout";

function NotFoundComponent() {
  return (
    <Layout>
      <div className="max-w-md mx-auto text-center py-24 px-4">
        <h1 className="text-7xl font-bold">404</h1>
        <p className="mt-2 text-muted-foreground">Page not found</p>
        <Link to="/" className="mt-6 inline-block px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium">Go home</Link>
      </div>
    </Layout>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SmartToolsHub — Free Online Tools for Everyone" },
      { name: "description", content: "Free, fast online tools: currency converter, unit converter, budget calculator, distance calculator and text tools. No signup." },
      { name: "keywords", content: "free online tools, currency converter, unit converter, budget calculator, distance calculator, word counter" },
      { property: "og:title", content: "SmartToolsHub — Free Online Tools" },
      { property: "og:description", content: "Free everyday tools for everyone, everywhere." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: () => <Outlet />,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}
