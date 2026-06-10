import Link from "next/link";
import Image from "next/image";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

// Wysokość ustalona tak, żeby logo dopasować do paska navbara (h-8/h-10).
// `next/image` z `priority` na navbar zapewnia, że obraz nie miga na LCP.
export default function Logo({ variant = "dark", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Leśne Sioło — Czeszów"
      className={`flex items-center gap-3 ${className ?? ""}`}
    >
      <Image
        src="/logo.png"
        alt="Leśne Sioło"
        width={220}
        height={64}
        priority
        className={`h-12 md:h-14 w-auto select-none ${
          variant === "light" ? "drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" : ""
        }`}
      />
      <span
        className={`hidden sm:inline-block h-7 w-px ${
          variant === "light"
            ? "bg-[color:var(--color-cream-soft)]/60"
            : "bg-[color:var(--color-line)]"
        }`}
      />
      <span
        className={`eyebrow hidden sm:inline-block !text-[0.65rem] !tracking-[0.4em] ${
          variant === "light"
            ? "!text-[color:var(--color-cream-soft)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
            : ""
        }`}
      >
        Czeszów
      </span>
    </Link>
  );
}
