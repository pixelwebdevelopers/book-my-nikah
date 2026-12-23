import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "full" | "icon" | "lockup";
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  variant = "full",
  size = "md",
  tone = "light",
  className = "",
}: BrandLogoProps) {
  if (variant === "icon") {
    const dim = size === "sm" ? 28 : size === "lg" ? 48 : 36;
    return (
      <Image
        src="/brand/icon.webp"
        alt={siteConfig.name}
        width={dim}
        height={dim}
        className={`shrink-0 object-contain ${className}`}
        priority
      />
    );
  }

  if (variant === "lockup") {
    const dim = size === "sm" ? 28 : size === "lg" ? 44 : 34;
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <Image
          src="/brand/icon.webp"
          alt=""
          width={dim}
          height={dim}
          className="shrink-0 object-contain"
          priority
        />
        <span className="leading-tight">
          <span
            className={`block text-sm font-semibold tracking-tight ${
              tone === "dark" ? "text-brand-ink-on-dark" : "text-brand-primary"
            }`}
          >
            {siteConfig.name}
          </span>
          <span
            className={`block text-[10px] tracking-wide ${
              tone === "dark"
                ? "text-brand-ink-on-dark-muted"
                : "text-brand-ink-secondary"
            }`}
          >
            Find • Book • Celebrate
          </span>
        </span>
      </span>
    );
  }

  const heightClass =
    size === "sm" ? "h-8" : size === "lg" ? "h-12" : "h-10";

  return (
    <Image
      src="/brand/logo.webp"
      alt={`${siteConfig.name} — Find, Book, Celebrate`}
      width={220}
      height={52}
      className={`${heightClass} w-auto shrink-0 object-contain ${className}`}
      priority
    />
  );
}
