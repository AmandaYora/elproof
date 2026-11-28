import { MessageCircle } from "lucide-react";
import { ctaClass } from "@/modules/homepage/components/cta";
import { whatsappUrl } from "@/modules/homepage/data/contact";

/** "Tanya lewat WhatsApp": opens a chat with a ready message; the visitor still presses send. */
export function WhatsAppCta({ variant = "outline", text }: { variant?: "outline" | "outline-inverted"; text?: string }) {
  return (
    <a href={whatsappUrl(text)} target="_blank" rel="noreferrer" className={ctaClass(variant, "md", "w-full sm:w-auto")}>
      <MessageCircle aria-hidden className="size-[18px]" /> Tanya lewat WhatsApp
    </a>
  );
}
