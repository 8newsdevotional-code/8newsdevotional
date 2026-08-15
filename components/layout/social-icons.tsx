import Link from "next/link";
import { Camera, MessageCircle, Play, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram, icon: Camera },
  { label: "YouTube", href: siteConfig.social.youtube, icon: Play },
  { label: "Telegram", href: siteConfig.social.telegram, icon: Send },
  { label: "WhatsApp", href: siteConfig.social.whatsapp, icon: MessageCircle }
];

export function SocialIcons({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-1">
      {socials.map((item) => {
        const Icon = item.icon;
        return (
          <Button key={item.label} variant="ghost" size="icon" asChild>
            <Link href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
              <Icon className={compact ? "h-4 w-4" : "h-5 w-5"} aria-hidden="true" />
            </Link>
          </Button>
        );
      })}
    </div>
  );
}
