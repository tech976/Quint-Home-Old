type Platform = "apple-home" | "alexa" | "google-home";

const LABELS: Record<Platform, string> = {
  "apple-home": "Apple Home",
  alexa: "Amazon Alexa",
  "google-home": "Google Home",
};

/**
 * Smart-home compatibility strip. Hairline-divided row with larger,
 * sleeker word-marks. Marks are inline SVG glyph + uppercase word-mark
 * in font-sans tracked — quiet and considered.
 */
export default function SmartHomeBadges({
  platforms,
}: {
  platforms: Platform[];
}) {
  if (platforms.length === 0) return null;

  return (
    <div className="mt-10 border-t border-line pt-6">
      <span className="eyebrow">Smart-home compatible</span>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 border-y border-line-soft">
        {platforms.map((platform, i) => (
          <div
            key={platform}
            className={[
              "flex items-center gap-3 px-2 py-5",
              i < platforms.length - 1
                ? "border-b sm:border-b-0 sm:border-r border-line-soft"
                : "",
            ].join(" ")}
          >
            <PlatformGlyph platform={platform} />
            <span className="text-[11px] tracking-[0.22em] uppercase text-charcoal-soft">
              {LABELS[platform]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlatformGlyph({ platform }: { platform: Platform }) {
  const shared = "h-5 w-5 shrink-0 text-charcoal";
  switch (platform) {
    case "apple-home":
      // Stylised house glyph — Apple Home wordmark
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.5 11.5 12 4l8.5 7.5" />
          <path d="M5.5 10.5V19a1 1 0 0 0 1 1H10v-5h4v5h3.5a1 1 0 0 0 1-1v-8.5" />
        </svg>
      );
    case "alexa":
      // Two concentric circles — Alexa ring
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "google-home":
      // Stylised peaked roof — Google Home
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={shared}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 12 12 3l9 9" />
          <path d="M5 11v9h14v-9" />
          <path d="M12 20v-6" />
        </svg>
      );
  }
}
