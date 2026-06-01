import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "link";
type Size = "default" | "lg";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  /**
   * When true, appends a subtle right-arrow that translates on hover.
   * Defaults to `false` to avoid regressing existing callers; recommend
   * `true` for key CTAs.
   */
  arrow?: boolean;
};

const base =
  "group inline-flex items-center justify-center font-sans font-normal transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal";

const variants: Record<Variant, string> = {
  primary:
    "bg-clay text-ivory hover:bg-earth",
  secondary:
    "bg-charcoal text-ivory hover:bg-void",
  ghost:
    "border border-charcoal/25 text-charcoal hover:bg-charcoal hover:text-ivory",
  link:
    "text-charcoal underline-offset-4 hover:underline px-0 py-0",
};

const sizes: Record<Size, string> = {
  default: "px-5 py-2.5 text-[11px] tracking-[0.18em] uppercase",
  lg: "px-6 py-3 text-[12px] tracking-[0.18em] uppercase",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "default",
  className,
  type = "button",
  disabled,
  arrow = false,
}: Props) {
  const classes = cn(base, variant !== "link" && sizes[size], variants[variant], className);

  const showArrow = arrow && variant !== "link";

  const content = (
    <>
      <span className="inline-block">{children}</span>
      {showArrow ? (
        <span
          aria-hidden="true"
          className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {content}
    </button>
  );
}
