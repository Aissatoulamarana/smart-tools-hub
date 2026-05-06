import { useEffect, useState } from "react";

export default function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => { setUrl(window.location.href); }, []);
  const enc = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const links = [
    { name: "WhatsApp", href: `https://wa.me/?text=${text}%20${enc}`, color: "bg-[#25D366]" },
    { name: "Twitter", href: `https://twitter.com/intent/tweet?text=${text}&url=${enc}`, color: "bg-[#1DA1F2]" },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc}`, color: "bg-[#1877F2]" },
  ];
  return (
    <div className="flex flex-wrap gap-2 items-center text-sm">
      <span className="text-muted-foreground">Share:</span>
      {links.map(l => (
        <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer"
           className={`px-3 py-1.5 rounded-full text-white text-xs font-medium ${l.color} hover:opacity-90 transition`}>
          {l.name}
        </a>
      ))}
    </div>
  );
}
