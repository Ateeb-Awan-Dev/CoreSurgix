import { useId } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  to?: string;
  variant?: "default" | "onDark" | "sidebar";
  showWordmark?: boolean;
  markClassName?: string;
  className?: string;
};

export function BrandMark({ className }: { className?: string }) {
  const gid = useId().replace(/:/g, "");
  const gradId = `cx-grad-${gid}`;
  return (
    <svg className={cn("shrink-0", className)} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id={gradId} x1="4" y1="6" x2="38" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366f1" />
          <stop offset="0.45" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gradId})`} />
      <path
        d="M11 20.5c0-5.2 3.4-8.8 8.8-8.8 3.2 0 5.6 1.2 7 3.2l-3.1 2.6c-.9-1.3-2.4-2-3.9-2-3 0-4.9 2-4.9 5s1.9 5 4.9 5c1.8 0 3.3-.8 4.2-2.2l3.2 2.4c-1.6 2.4-4.3 3.8-7.6 3.8-5.5 0-9.5-3.6-9.5-8.9z"
        fill="white"
        fillOpacity={0.96}
      />
      <path d="M27 11.5 33 20l-6 8.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeOpacity={0.96} />
    </svg>
  );
}

export default function BrandLogo({
  to = "/",
  className,
  variant = "default",
  showWordmark = true,
  markClassName,
}: BrandLogoProps) {
  const wordmark =
    variant === "onDark" ? (
      <span className="text-lg font-bold font-heading tracking-tight bg-gradient-to-r from-white via-cyan-200 to-violet-200 bg-clip-text text-transparent">
        CoreSurgix
      </span>
    ) : variant === "sidebar" ? (
      <span className="text-sm font-bold font-heading text-sidebar-foreground tracking-tight">
        Core<span className="text-primary">Surgix</span>
      </span>
    ) : (
      <span className="text-lg font-bold font-heading text-gradient tracking-tight">CoreSurgix</span>
    );

  return (
    <Link to={to} className={cn("flex items-center gap-2.5 shrink-0", className)}>
      <BrandMark className={markClassName ?? "w-9 h-9"} />
      {showWordmark && wordmark}
    </Link>
  );
}
