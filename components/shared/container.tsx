import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  /**
   * Reserved for marginal needs only. Default is the standard editorial width.
   * `wide` is for hero / lifestyle full-bleed-adjacent layouts.
   * `editorial` is for long-form reading columns (journal, about).
   * `narrow` is for centered editorial text moments.
   */
  size?: "default" | "wide" | "narrow" | "editorial";
};

export default function Container({ children, className, size = "default" }: Props) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-10 lg:px-16",
        size === "default" && "max-w-[1320px]",
        size === "wide" && "max-w-[1520px]",
        size === "editorial" && "max-w-[920px]",
        size === "narrow" && "max-w-[760px]",
        className,
      )}
    >
      {children}
    </div>
  );
}
