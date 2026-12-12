import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "header" | "footer";
  className?: string;
  showSubtext?: boolean;
}

/**
 * Renders the official Regal Crest Realty logo preserving exact aspect ratio
 * and visual integrity across light and dark backgrounds.
 */
export function BrandLogo({
  variant = "dark",
  size = "header",
  className = "",
  showSubtext = true,
}: BrandLogoProps) {
  const { hasOfficialLogo, logoLightSrc, logoDarkSrc, logoAlt } =
    siteConfig.brand;

  const primaryTextColor = variant === "light" ? "text-white" : "text-navy";
  const subTextColor = variant === "light" ? "text-gold" : "text-gold-dark";
  const ruleColor = variant === "light" ? "bg-gold/60" : "bg-gold/80";

  const logoHeightClass =
    size === "footer" ? "h-14 sm:h-16 w-auto" : "h-11 sm:h-[52px] w-auto";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.company.name} — Home`}
      className={`group inline-flex items-center focus-visible:outline-none ${className}`}
    >
      {hasOfficialLogo ? (
        <Image
          src={variant === "light" ? logoLightSrc : logoDarkSrc}
          alt={logoAlt}
          width={240}
          height={102}
          priority
          unoptimized
          className={`${logoHeightClass} object-contain transition-opacity duration-300`}
        />
      ) : (
        <span className="flex flex-col leading-none select-none">
          <span
            className={`font-serif text-[1.28rem] sm:text-[1.45rem] font-medium tracking-[0.14em] uppercase transition-colors duration-300 ${primaryTextColor}`}
          >
            Regal Crest
          </span>
          {showSubtext && (
            <span className="mt-1 flex items-center gap-2">
              <span
                className={`h-[1px] w-4 transition-all duration-300 group-hover:w-6 ${ruleColor}`}
              />
              <span
                className={`font-sans text-[0.62rem] font-semibold tracking-[0.34em] uppercase transition-colors duration-300 ${subTextColor}`}
              >
                Realty
              </span>
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
