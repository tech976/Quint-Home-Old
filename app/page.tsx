import Hero from "@/components/home/hero";
import TrustStrip from "@/components/home/trust-strip";
import BrandIntro from "@/components/home/brand-intro";
import Range from "@/components/home/range";
import LivedIn from "@/components/home/lived-in";
import FeaturedScents from "@/components/home/featured-scents";
import Origin from "@/components/home/origin";
import Technology from "@/components/home/technology";
import Closing from "@/components/home/closing";

/**
 * Home — image-led editorial sequence.
 *
 * Order:
 *   01  Hero          — cinema-width video playlist
 *   --  TrustStrip    — hairline-bracketed credentials
 *   02  BrandIntro    — "Air, Elevated." masthead + identity mosaic
 *   03  Range         — five image-dominant product spreads
 *   04  LivedIn       — nine-up magazine spread of lived rooms
 *   05  FeaturedScents — four hero tiles + full-bleed wax-seal moment
 *   06  Origin        — image pair + one italic quote
 *   07  Technology    — dark void, full-bleed macro + operation video
 *   08  Closing       — journal previews + full-bleed monogram closing
 *
 * No GridDivider between Technology and Closing — the dark-band → white
 * transition is enough contrast on its own.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <BrandIntro />
      <Range />
      <LivedIn />
      <FeaturedScents />
      <Origin />
      <Technology />
      <Closing />
    </>
  );
}
