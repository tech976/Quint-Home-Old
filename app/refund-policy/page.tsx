import Container from "@/components/shared/container";
import PageHeader from "@/components/shared/page-header";

export const metadata = {
  title: "Refund Policy",
  description:
    "Quint Home's 7-day return policy — straightforward, brand-confident, and built around the way a considered home actually buys.",
};

const LAST_UPDATED = "20 May 2026";

export default function RefundPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Returns & Refunds"
        title="Seven days, no questions asked."
        intro="We build the diffusers we want in our own homes, and we expect them to be the diffusers you want in yours. If they aren't, send them back."
      />

      <section className="pb-24">
        <Container size="narrow">
          <p className="text-[12px] tracking-[0.14em] uppercase text-charcoal-soft border-t border-line pt-5">
            Last updated · {LAST_UPDATED}
          </p>

          <div className="mt-12 space-y-14 text-[14px] md:text-[15px] leading-[1.8] text-charcoal-soft">
            <Section title="The window.">
              <p>
                You have seven calendar days from the day your order is delivered to initiate a return. The clock starts on the date the courier marks the parcel as delivered to your address, not the date you open the box.
              </p>
              <p>
                To start a return, write to <a href="mailto:semilr@hotmail.com" className="text-charcoal underline-offset-4 hover:underline">semilr@hotmail.com</a> with your order number and a one-line reason. The reason is for our own learning — it has no bearing on whether the return is accepted.
              </p>
            </Section>

            <Section title="Condition of returned items.">
              <p>
                For a return to qualify for refund, the product must come back in saleable condition:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="text-charcoal">Fragrance oils</span> — the bottle must be sealed, with the tamper-evident neck wrap intact. An opened oil cannot be re-sold and so cannot be refunded, except in the case of a manufacturing defect.
                </li>
                <li>
                  <span className="text-charcoal">Diffusers</span> — must be unused, with the protective films in place on the body and base. The original box, manual, power cable, and any accessories must be returned together. We do not require the outer shipping carton, but the product packaging must be unmarked.
                </li>
              </ul>
              <p>
                If the unit has been plugged in, set up in the companion app, or has run for any length of time, it does not qualify as unused. In that case, you may still raise the return — defects and quality issues are covered separately below.
              </p>
            </Section>

            <Section title="Refund timeline.">
              <p>
                Once the returned parcel reaches us in Mumbai, we inspect it within two business days. If the product qualifies, the refund is initiated on the same day. The funds reach the original payment instrument within 7–10 working days, depending on whether you paid by UPI, card, or net banking.
              </p>
              <p>
                We refund to the original instrument only. If the card or account has since been closed, write to us and we will arrange a bank transfer in its place.
              </p>
            </Section>

            <Section title="Exchanges.">
              <p>
                If you want to swap a scent or move between diffuser tiers (Studio to Atelier, or the reverse), say so when you initiate the return. We will hold the refund and dispatch the replacement instead. If there is a price difference, we will collect or refund it as part of the exchange.
              </p>
            </Section>

            <Section title="Defective or damaged items.">
              <p>
                In the rare event that something arrives broken, doesn&rsquo;t power on, or develops a fault within the 12-month warranty period, the seven-day window does not apply. Write to us with the order number and a short video of the issue, and we will either replace the unit or refund it in full, including the original shipping cost. Defective returns are at our expense — we arrange the pickup, you don&rsquo;t pay for the reverse logistics.
              </p>
              <p>
                Fragrance is, by nature, a personal thing. If you receive a scent and find that it doesn&rsquo;t suit your space, that is not a defect — but it is a perfectly valid reason to use the seven-day window above.
              </p>
            </Section>

            <Section title="Return shipping.">
              <p>
                For returns of unused product within the seven-day window, the cost of return shipping is borne by the customer. For defective or damaged items, we cover it. We recommend using a tracked courier for any return; we cannot refund parcels that don&rsquo;t reach us.
              </p>
              <p>
                Where possible, we will arrange a reverse pickup through our courier partner from your address. This is available across most pincodes in India.
              </p>
            </Section>

            <Section title="What can&rsquo;t be returned.">
              <ul className="list-disc pl-5 space-y-2">
                <li>Opened fragrance oils (except for defects).</li>
                <li>Used or set-up diffusers (except for defects within the warranty period).</li>
                <li>Items returned after the seven-day window has closed.</li>
                <li>Promotional or complimentary items received as part of a paid order.</li>
              </ul>
            </Section>

            <Section title="Questions before you return.">
              <p>
                If you are unsure whether your situation qualifies, write in first — it is often quicker than guessing. We are reachable at <a href="mailto:semilr@hotmail.com" className="text-charcoal underline-offset-4 hover:underline">semilr@hotmail.com</a> and on WhatsApp at <a href="https://wa.me/919819345550" className="text-charcoal underline-offset-4 hover:underline">+91 98193 45550</a>, Monday to Saturday, 10:00–19:00 IST.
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
