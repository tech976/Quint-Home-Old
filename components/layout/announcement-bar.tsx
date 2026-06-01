import Link from "next/link";

/**
 * Announcement bar — intentionally quiet.
 *
 * A single static line of brand context sits centered on the void bar with
 * a small "Visit the journal →" link on the right. Previously this cycled
 * three messages every 6s; that competed with the new hero video and added
 * unnecessary motion to the first viewport. The brand label on the left
 * was dropped — it was redundant with the logo immediately below.
 */
export default function AnnouncementBar() {
  return (
    <div className="w-full bg-void text-ivory border-b border-ivory/10">
      <div className="mx-auto max-w-[1520px] px-6 md:px-10 py-2 text-[10px] tracking-[0.22em] uppercase">
        <div className="grid grid-cols-3 items-center gap-4">
          <span aria-hidden className="hidden md:block" />

          <p
            className="col-start-1 md:col-start-2 col-span-3 md:col-span-1 text-center text-ivory/80 truncate"
          >
            Air, Elevated · Hotel-grade fragrance from Mumbai · Launching 2026
          </p>

          <Link
            href="/journal"
            className="hidden md:block text-right text-ivory/70 hover:text-ivory transition-colors"
          >
            Visit the journal <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
