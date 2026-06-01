import Container from "@/components/shared/container";
import PageHeader from "@/components/shared/page-header";

export const metadata = {
  title: "Shipping",
  description:
    "Free shipping across India. Dispatched from Mumbai within 1–2 business days, packed for glass.",
};

const LAST_UPDATED = "20 May 2026";

const ZONES = [
  { label: "Mumbai metropolitan area", window: "2–3 business days" },
  { label: "Tier 1 cities — Delhi, Bangalore, Pune, Hyderabad, Chennai, Kolkata, Ahmedabad", window: "3–5 business days" },
  { label: "Rest of India, including northeast and J&K", window: "5–8 business days" },
];

export default function ShippingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shipping"
        title="Packed for glass. Sent from Mumbai."
        intro="Every order ships free across India. Diffusers and oil bottles travel together, padded for the road, and tracked from our door to yours."
      />

      <section className="pb-16">
        <Container size="narrow">
          <p className="text-[12px] tracking-[0.14em] uppercase text-charcoal-soft border-t border-line pt-5">
            Last updated · {LAST_UPDATED}
          </p>

          <div className="mt-12 space-y-14 text-[14px] md:text-[15px] leading-[1.8] text-charcoal-soft">
            <Section title="Free across India.">
              <p>
                Shipping is on us. There is no minimum order value, no surcharge for far-flung pincodes, and no separate handling fee on glass-bottle orders. The price you see at checkout is the price you pay.
              </p>
              <p>
                At launch, we ship within India only. International shipping is on the roadmap and will go live once we have established reliable customs partners for fragrance oil consignments. If you are abroad and would like to be told when that happens, write to <a href="mailto:semilr@hotmail.com" className="text-charcoal underline-offset-4 hover:underline">semilr@hotmail.com</a>.
              </p>
            </Section>

            <Section title="Dispatch.">
              <p>
                Orders placed before 14:00 IST on a business day are packed the same afternoon and handed to the courier the next morning. Orders placed after that, or on a Sunday or public holiday, are dispatched on the next working day.
              </p>
              <p>
                We will not pre-empt the dispatch window over a weekend just to mark something &ldquo;shipped&rdquo;. The parcel leaves our studio when there is a courier to take it.
              </p>
            </Section>

            <Section title="Delivery windows.">
              <p>
                Once a parcel is with the courier, the time it takes to reach you depends on where you are. The windows below are typical and not guaranteed — peak season, weather, and last-mile pincode availability can each add a day or two.
              </p>
              <ul className="space-y-3 pt-2">
                {ZONES.map((zone) => (
                  <li key={zone.label} className="border-t border-line pt-3 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-x-6 gap-y-1">
                    <span className="text-charcoal">{zone.label}</span>
                    <span className="text-[11px] tracking-[0.14em] uppercase text-charcoal-soft sm:text-right">
                      {zone.window}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Fragile handling.">
              <p>
                Our oil bottles are amber glass — chosen because amber glass protects fragrance from UV degradation, and because plastic ages in ways amber glass does not. The trade-off is that glass requires packing. Every Quint Home parcel ships in a double-walled corrugated carton, with cradle inserts that hold each bottle and each diffuser independently. Oil bottles are bagged before they enter the cradle in case the seal is ever compromised in transit.
              </p>
              <p>
                In the rare case that something arrives broken in spite of all of this, photograph the unopened carton and the damaged contents and write to us within 48 hours of delivery. We will replace it at no cost.
              </p>
            </Section>

            <Section title="Tracking.">
              <p>
                You will receive two emails once an order is placed — an order confirmation, and a separate shipping confirmation with the AWB number and a tracking link. SMS and WhatsApp updates are sent as the parcel moves through the courier network. If you do not receive a tracking link within 48 hours of placing the order, write in and we will resend it manually.
              </p>
            </Section>

            <Section title="Courier partners.">
              <p>
                We route through <span className="text-charcoal">Shiprocket</span>, which selects the appropriate last-mile carrier for each pincode — most often <span className="text-charcoal">Delhivery</span>, <span className="text-charcoal">Bluedart</span>, or <span className="text-charcoal">Ekart</span>. For Mumbai, we sometimes use our own runner for same-day delivery within the metropolitan limits; this is offered as an option at checkout when applicable.
              </p>
              <p>
                We do not currently ship by India Post for fragile consignments. If a courier service is genuinely unavailable to your pincode, we will write to you within a working day of the order and arrange an alternative or a refund.
              </p>
            </Section>

            <Section title="Address changes and re-attempts.">
              <p>
                If you need to change a delivery address after the order is placed, write in as quickly as you can. Once the parcel has been handed to the courier, address changes are at the courier&rsquo;s discretion and may add a day or two to the delivery window.
              </p>
              <p>
                Our couriers attempt delivery up to three times. After the third failed attempt, the parcel returns to our studio in Mumbai, and we will reach out to confirm whether you would like a re-dispatch or a refund.
              </p>
            </Section>

            <Section title="Customs and duties.">
              <p>
                For domestic orders, GST is included in the displayed price — there is nothing additional to pay on delivery. International shipping is not offered at launch; once it is, any applicable duties and taxes will be the responsibility of the importer.
              </p>
            </Section>
          </div>
        </Container>
      </section>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-[20px] md:text-[24px] leading-[1.25] tracking-[-0.012em] text-charcoal mb-5">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
