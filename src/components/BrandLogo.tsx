"use client";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  /** Visual size of the mark */
  size?: "nav" | "hero" | "footer";
};

const sizes = {
  nav: "h-10 w-10 sm:h-11 sm:w-11",
  hero: "h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28",
  footer: "h-10 w-10",
} as const;

export function BrandLogo({ className = "", size = "nav" }: BrandLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo.jpg"
      alt="Prime Dispatch & Recruiting"
      className={`rounded-sm object-cover shadow-[0_0_0_1px_rgba(42,41,38,0.9)] ${sizes[size]} ${className}`}
      width={640}
      height={640}
      decoding="async"
    />
  );
}
