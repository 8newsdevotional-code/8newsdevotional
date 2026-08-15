"use client";

import { Link2, MessageCircle, Send, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function SocialShare({ title, url }: { title: string; url: string }) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
    { label: "Facebook", icon: Share2, href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { label: "X", icon: Send, href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}` },
    { label: "Telegram", icon: Send, href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}` }
  ];

  async function copyLink() {
    await navigator.clipboard.writeText(url);
    toast.success("లింక్ కాపీ అయింది");
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {links.map((item) => {
        const Icon = item.icon;
        return (
          <Button key={item.label} asChild variant="outline" size="sm">
            <a href={item.href} target="_blank" rel="noreferrer">
              <Icon className="h-4 w-4" />
              {item.label}
            </a>
          </Button>
        );
      })}
      <Button variant="ghost" size="sm" onClick={copyLink}>
        <Link2 className="h-4 w-4" />
        Copy
      </Button>
    </div>
  );
}
