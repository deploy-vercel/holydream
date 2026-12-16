import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const sizes = { sm: "h-9", md: "h-11", lg: "h-12 sm:h-14 lg:h-[76px]" } as const;

export function Logo({
  size = "md",
  card = false,
  preload = false,
  className,
}: {
  size?: keyof typeof sizes | string;
  card?: boolean;
  preload?: boolean;
  className?: string;
}) {
  const { identity, branding } = site;
  return (
    <Link
      href="/"
      aria-label={`${identity.name} — home`}
      className={cn("inline-flex shrink-0 items-center", card && "rounded-xl bg-white px-3 py-2 shadow-sm", className)}
    >
      <Image
        src={branding.logo}
        alt={identity.name}
        width={branding.logoWidth}
        height={branding.logoHeight}
        preload={preload}
        loading={preload ? "eager" : undefined}
        sizes="(min-width: 1024px) 220px, 180px"
        className={cn("w-auto", sizes[size as keyof typeof sizes] ?? size)}
      />
    </Link>
  );
}
