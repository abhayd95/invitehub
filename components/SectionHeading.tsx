"use client";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 md:mb-10 ${align === "center" ? "text-center" : "text-left"} ${className}`}>
      <h2 className="font-heading text-2xl tracking-tight text-balance text-[var(--accent)] dark:text-gold sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-balance text-sm text-[var(--muted)] sm:text-base md:text-lg">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-0.5 w-16 bg-gradient-to-r from-gold to-maroon rounded-full ${
          align === "center" ? "mx-auto" : ""
        }`}
        aria-hidden
      />
    </div>
  );
}
