import Image from "next/image";
import { assetPath } from "@/lib/asset-path";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src={assetPath("/images/eldor-logo-dark-transparent.png")}
        alt="ELDOR Elektro Dobříš"
        width={907}
        height={400}
        className="h-12 w-auto object-contain sm:h-14"
        priority
      />
    </span>
  );
}
