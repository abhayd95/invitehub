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
    <div className={`mb-10 ${align === "center" ? "text-center" : "text-left"} ${className}`}>
      <h2 className="font-heading text-3xl md:text-4xl text-[var(--accent)] dark:text-gold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[var(--muted)] max-w-2xl mx-auto text-base md:text-lg">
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
