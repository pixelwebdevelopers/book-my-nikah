import Image from "next/image";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "full" | "icon";
  size?: "xs" | "sm" | "md" | "lg";
  /**
   * "light" = for light backgrounds (uses dark-green text logo `/brand/logo-dark.webp`)
   * "dark"  = for dark backgrounds (uses white text logo `/brand/logo-light.webp`)
   */
  surface?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  variant = "full",
  size = "md",
  surface = "light",
  className = "",
}: BrandLogoProps) {
  if (variant === "icon") {
    const dim =
      size === "xs" ? 24 : size === "sm" ? 28 : size === "lg" ? 48 : 36;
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

  const heightClass =
    size === "xs"
      ? "h-6 max-w-[155px]"
      : size === "sm"
        ? "h-7 max-w-[175px]"
        : size === "lg"
          ? "h-12"
          : "h-10";
  const src =
    surface === "dark" ? "/brand/logo-light.webp" : "/brand/logo-dark.webp";

  return (
    <Image
      src={src}
      alt={`${siteConfig.name} — Find, Book, Celebrate`}
      width={220}
      height={52}
      className={`${heightClass} w-auto shrink-0 object-contain ${className}`}
      priority
    />
  );
}
