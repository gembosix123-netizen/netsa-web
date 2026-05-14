import { cn } from "@/lib/utils";
import { glassPanel } from "@/lib/glass";
import { Link } from "@/i18n/navigation";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function ShimmerButton({ href, children, className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        glassPanel(
          "relative inline-flex w-full items-center justify-center overflow-hidden rounded-full px-4 py-3 text-center text-xs font-semibold text-white shadow-[0_0_40px_-12px_var(--accent-2)] transition hover:border-emerald-400/35 hover:bg-emerald-400/10 md:text-sm",
        ),
        className,
      )}
    >
      <span
        className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-70 animate-shimmer"
        aria-hidden
      />
      <span className="relative">{children}</span>
    </Link>
  );
}
