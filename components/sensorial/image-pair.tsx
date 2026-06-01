import Image from "next/image";
import { cn } from "@/lib/utils";

type Item = {
  src: string;
  alt: string;
  caption?: string;
  fit?: "cover" | "contain";
  imageFocus?: string;
};

type Split = "equal" | "left-heavy" | "right-heavy";
type Aspect = "tall" | "square" | "video";

type Props = {
  left: Item;
  right: Item;
  split?: Split;
  aspect?: Aspect;
  className?: string;
};

const ASPECT: Record<Aspect, string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  video: "aspect-video",
};

const SPLIT: Record<Split, { left: string; right: string }> = {
  equal: { left: "md:col-span-6", right: "md:col-span-6" },
  "left-heavy": { left: "md:col-span-7", right: "md:col-span-5" },
  "right-heavy": { left: "md:col-span-5", right: "md:col-span-7" },
};

/**
 * Two-image editorial pair with hairline captions. Stacks on mobile.
 */
export default function ImagePair({
  left,
  right,
  split = "equal",
  aspect = "tall",
  className,
}: Props) {
  const sp = SPLIT[split];
  return (
    <div
      className={cn("grid grid-cols-1 md:grid-cols-12 gap-y-6 gap-x-3", className)}
    >
      {[
        { item: left, span: sp.left },
        { item: right, span: sp.right },
      ].map(({ item, span }, i) => (
        <figure key={i} className={cn("relative", span)}>
          <div
            className={cn(
              "relative w-full overflow-hidden bg-white",
              ASPECT[aspect],
            )}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className={
                item.fit === "contain" ? "object-contain p-6" : "object-cover"
              }
              style={item.imageFocus ? { objectPosition: item.imageFocus } : undefined}
            />
          </div>
          {item.caption ? (
            <figcaption className="mt-3 inline-flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
              <span aria-hidden className="h-px w-5 bg-clay/70" />
              {item.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
