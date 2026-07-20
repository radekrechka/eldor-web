import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { contact } from "@/data/site";
import { assetPath } from "@/lib/asset-path";

export function TopBar() {
  const items = [
    { icon: MapPin, text: contact.cityShort },
    { icon: Clock, text: contact.hoursShort },
    { icon: Phone, text: contact.phone, href: `tel:${contact.phone.replaceAll(" ", "")}` },
    { icon: Mail, text: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <div className="bg-[#020617] text-white">
      <div className="section-shell flex flex-wrap items-center gap-x-6 gap-y-2 py-2 text-xs font-medium text-slate-200 sm:text-sm">
        {items.map(({ icon: Icon, text, href }) => (
          <a key={text} href={href ?? assetPath("/#kontakt")} className="focus-ring inline-flex items-center gap-2 rounded-sm hover:text-[#FACC15]">
            <Icon aria-hidden className="h-4 w-4 text-[#FACC15]" />
            <span>{text}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
