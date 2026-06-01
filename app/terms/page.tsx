import Container from "@/components/shared/container";
import PageHeader from "@/components/shared/page-header";

export const metadata = {
  title: "Terms of Service",
  description:
    "The terms under which Quint Home — operated by Rusera Lifestyle, Mumbai — sells diffusers and fragrance oils within India.",
};

const LAST_UPDATED = "20 May 2026";

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Terms of Service"
        title="The agreement, in plain language."
        intro="These terms govern your purchase and use of Quint Home products. They are written to be read — please take a moment with them before you place an order."
      />

      <section className="pb-24">
        <Container size="narrow">
          <p className="text-[12px] tracking-[0.14em] uppercase text-charcoal-soft border-t border-line pt-5">
            Last updated · {LAST_UPDATED}
          </p>

          <div className="mt-12 space-y-14 text-[14px] md:text-[15px] leading-[1.8] text-charcoal-soft">
            <Section title="Who we are.">
              <p>
                The Quint Home brand, website (<span className="text-charcoal">quinthome.com</span>), and product range are owned and operated by <span className="text-charcoal">Rusera Lifestyle</span>, a sole proprietorship of <span className="text-charcoal">Semil Ramesh Rambhiya</span>, with its principal place of business in Mumbai, Maharashtra, India.
              </p>
              <p>
                When these terms refer to &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;Quint Home&rdquo;, they mean Rusera Lifestyle. When they refer to &ldquo;you&rdquo;, they mean the individual placing an order or browsing the site. Placing an order constitutes acceptance of these terms.
              </p>
            </Section>

            <Section title="The products.">
              <p>
                Quint Home sells two categories of product:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="text-charcoal">Cold-air nebulizing diffusers</span> — engineered for indoor residential use. Our diffusers are not designed or rated for commercial deployment, outdoor use, or use in spaces exceeding the rated coverage area. Use beyond these conditions voids the warranty.
                </li>
                <li>
                  <span className="text-charcoal">Fragrance oils</span> — formulated to international IFRA (International Fragrance Association) standards and intended for use with Quint Home diffusers only. They are not suitable as skin oils, body oils, food flavourings, or candle additives, and they are not intended for use in ultrasonic or reed diffusers from other manufacturers.
                </li>
              </ul>
              <p>
                Quint Home fragrance oils are concentrated. Decanting them, mixing them, or using them in equipment not designed for nebulizing 100% concentration oils can damage the equipment and may pose a safety hazard. We do not warrant performance or safety in any such use.
              </p>
            </Section>

            <Section title="Pricing and payment.">
              <p>
                All prices are listed in Indian Rupees (INR) and are inclusive of applicable Goods and Services Tax. Payment is processed in INR through Razorpay Software Private Limited, our payment gateway. We accept UPI, all major Indian credit and debit cards, net banking, and select wallet methods.
              </p>
              <p>
                We reserve the right to correct pricing errors before an order is dispatched. In the unlikely event of a material pricing error, we will reach out to you with the corrected price and offer a refund or amended order, at your option.
              </p>
            </Section>

            <Section title="Order acceptance.">
              <p>
                The display of products on the site is an invitation to treat, not a binding offer. An order is placed when you complete checkout, and an agreement is formed only when we accept the order — typically signalled by the dispatch confirmation email.
              </p>
              <p>
                We reserve the right to decline an order, in whole or in part, where stock is unavailable, where we suspect fraudulent activity, or where the delivery pincode is outside our serviceable area. In any such case, the order is refunded in full.
              </p>
            </Section>

            <Section title="Shipping, returns, and refunds.">
              <p>
                Shipping terms are set out in our <a href="/shipping" className="text-charcoal underline-offset-4 hover:underline">Shipping Policy</a>. Returns and refunds are set out in our <a href="/refund-policy" className="text-charcoal underline-offset-4 hover:underline">Refund Policy</a>. Both documents form part of these terms.
              </p>
            </Section>

            <Section title="Warranty.">
              <p>
                Every Quint Home diffuser is covered by a 12-month manufacturer&rsquo;s warranty against defects in workmanship and materials, from the date of delivery. The warranty covers component failure under normal residential use. It does not cover damage from misuse, unauthorised disassembly, immersion in water, use with non-Quint Home oils, or accidental physical damage.
              </p>
              <p>
                Fragrance oils are not covered by a performance warranty beyond the seven-day window described in the Refund Policy — fragrance is, by nature, personal, and a scent that suits one space may not suit another.
              </p>
            </Section>

            <Section title="Intellectual property.">
              <p>
                The Quint Home name, the &ldquo;Air, Elevated.&rdquo; tagline, the names of individual scents and diffuser models, the device industrial design, the photography, the editorial copy on this site, and the visual identity (including the wordmark and colour system) are the property of Rusera Lifestyle and are protected by Indian and international law on trademark, copyright, and design.
              </p>
              <p>
                Nothing in your purchase of a Quint Home product transfers any rights to use these marks or assets. Personal, non-commercial sharing of photographs of your own diffuser is welcome and warmly encouraged; commercial use of any Quint Home material requires written permission.
              </p>
            </Section>

            <Section title="Limitation of liability.">
              <p>
                To the maximum extent permitted by Indian law, our total liability to you in connection with the purchase or use of a Quint Home product is limited to the price you paid for that product. We are not liable for indirect, consequential, or incidental losses — including, without limitation, damage to surrounding furniture or interiors from fragrance oil spillage in cases where the oil was decanted from its original bottle.
              </p>
              <p>
                Nothing in this section limits liability for death or personal injury caused by our negligence, or for any liability that cannot be limited under Indian law.
              </p>
            </Section>

            <Section title="User content.">
              <p>
                If you write a review, submit a photograph through our channels, or otherwise share content with us, you grant Quint Home a non-exclusive, royalty-free, worldwide licence to display that content on our website, our social channels, and our marketing materials, with attribution. You can withdraw this licence at any time by writing in.
              </p>
            </Section>

            <Section title="Governing law and jurisdiction.">
              <p>
                These terms are governed by the laws of India. Any dispute arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts at Mumbai, Maharashtra.
              </p>
              <p>
                We would, of course, prefer to resolve any disagreement without recourse to a court. If you have a concern, write to <a href="mailto:semilr@hotmail.com" className="text-charcoal underline-offset-4 hover:underline">semilr@hotmail.com</a> first — we read every email and answer almost all of them ourselves.
              </p>
            </Section>

            <Section title="Changes to these terms.">
              <p>
                We may update these terms from time to time. Material changes will be reflected on this page with a revised &ldquo;Last updated&rdquo; date, and where the change is significant, communicated by email to active customers. Orders placed before a change are governed by the version of the terms in force at the time of order.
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
