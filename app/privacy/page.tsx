import Container from "@/components/shared/container";
import PageHeader from "@/components/shared/page-header";

export const metadata = {
  title: "Privacy",
  description:
    "How Quint Home — operated by Rusera Lifestyle, Mumbai — collects, uses, and protects your personal data, in line with India's Digital Personal Data Protection Act, 2023.",
};

const LAST_UPDATED = "20 May 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="What we hold, and what we don't."
        intro="Quint Home is operated by Rusera Lifestyle, a Mumbai-based proprietorship of Semil Ramesh Rambhiya. This policy explains the personal data we collect, the reasons we collect it, and the rights you hold over it under the Digital Personal Data Protection Act, 2023."
      />

      <section className="pb-24">
        <Container size="narrow">
          <p className="text-[12px] tracking-[0.14em] uppercase text-charcoal-soft border-t border-line pt-5">
            Last updated · {LAST_UPDATED}
          </p>

          <div className="mt-12 space-y-14 text-[14px] md:text-[15px] leading-[1.8] text-charcoal-soft">
            <Section title="Who we are.">
              <p>
                Rusera Lifestyle (the &ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) is a proprietorship registered in Mumbai, Maharashtra, India, and is the legal entity behind the Quint Home brand. For the purposes of the Digital Personal Data Protection Act, 2023 (the &ldquo;DPDP Act&rdquo;), we are the Data Fiduciary in respect of personal data collected through this website and our customer service channels.
              </p>
              <p>
                The Data Protection Officer can be reached at <a href="mailto:semilr@hotmail.com" className="text-charcoal underline-offset-4 hover:underline">semilr@hotmail.com</a>.
              </p>
            </Section>

            <Section title="What we collect.">
              <p>
                We collect only the data we need to fulfil orders, support our customers, and run a small business well. In practice, that means:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <span className="text-charcoal">Checkout data</span> — your name, billing and shipping addresses, email address, phone number, and order contents. Payment instrument details are handled by Razorpay; we never see or store your card number, UPI handle, or net-banking credentials.
                </li>
                <li>
                  <span className="text-charcoal">Account data</span> — if you create a Quint Home account, the email address you sign in with and a password hash. We never store your password in plain text.
                </li>
                <li>
                  <span className="text-charcoal">Newsletter data</span> — your email address and, optionally, your first name, if you subscribe to the Journal or product updates.
                </li>
                <li>
                  <span className="text-charcoal">Contact forms</span> — anything you write to us, plus the email or phone number you use to write it.
                </li>
                <li>
                  <span className="text-charcoal">Diagnostic data</span> — basic, anonymised analytics about how pages load and which routes are visited. We do not build advertising profiles.
                </li>
              </ul>
              <p>
                We do not knowingly collect data from children under the age of 18. If you believe a minor has shared data with us, please write in and we will erase it.
              </p>
            </Section>

            <Section title="Why we collect it.">
              <p>
                Every category above has a single, narrow purpose: fulfilling the order you placed, answering the question you asked, or sending the email you signed up for. We do not sell personal data. We do not rent personal data. We do not share it with third parties for advertising purposes.
              </p>
              <p>
                Where we rely on consent (newsletter, optional analytics), you may withdraw that consent at any time. Where we rely on contract performance (your order), we hold data only for as long as the order, warranty, and statutory accounting periods require.
              </p>
            </Section>

            <Section title="Where it is stored.">
              <p>
                Customer and order data is held in our Shopify storefront, which operates on Shopify Inc.&rsquo;s infrastructure with industry-standard encryption in transit and at rest. Payment authorisation is handled by Razorpay Software Private Limited. Shipping data is shared with our courier partners (currently Shiprocket and, where Shiprocket routes through it, Delhivery) only for the duration required to deliver your order.
              </p>
              <p>
                We retain order records for seven financial years, as required by Indian tax law, and erase them thereafter. Newsletter records are erased on unsubscribe.
              </p>
            </Section>

            <Section title="Third parties we work with.">
              <p>
                The complete list of processors that may handle your data on our behalf:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><span className="text-charcoal">Shopify</span> — storefront, checkout, customer accounts.</li>
                <li><span className="text-charcoal">Razorpay</span> — payment processing.</li>
                <li><span className="text-charcoal">Shiprocket / Delhivery</span> — order fulfilment and last-mile delivery.</li>
                <li><span className="text-charcoal">Email service provider</span> — transactional and newsletter email delivery.</li>
              </ul>
              <p>
                Each is contractually bound to use your data only for the purpose we engage them for. If this list changes, this policy will change with it.
              </p>
            </Section>

            <Section title="Cookies.">
              <p>
                We use a small number of strictly necessary cookies — the ones that hold your cart between pages, keep you logged into your account, and remember whether you have dismissed the announcement bar. These do not require consent under the DPDP Act because the service cannot function without them.
              </p>
              <p>
                We use anonymised analytics to understand which pages are read and where customers fall out of checkout. No advertising or cross-site tracking cookies are set.
              </p>
            </Section>

            <Section title="Your rights.">
              <p>
                Under the DPDP Act, you have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Access the personal data we hold about you.</li>
                <li>Correct any inaccuracy in that data.</li>
                <li>Erase your data, subject to legal retention obligations (e.g. tax records for completed orders).</li>
                <li>Withdraw consent for any processing previously consented to (e.g. newsletter).</li>
                <li>Nominate another individual to exercise these rights on your behalf in the event of your death or incapacity.</li>
                <li>Lodge a grievance with us, and escalate it to the Data Protection Board of India if unresolved.</li>
              </ul>
              <p>
                To exercise any of these rights, write to <a href="mailto:semilr@hotmail.com" className="text-charcoal underline-offset-4 hover:underline">semilr@hotmail.com</a> from the email address associated with your account. We will respond within 30 days.
              </p>
            </Section>

            <Section title="Grievance redressal.">
              <p>
                Our Grievance Officer for the purposes of the DPDP Act and the Information Technology Rules, 2011 is:
              </p>
              <p className="not-italic">
                <span className="text-charcoal">Semil Ramesh Rambhiya</span><br />
                Rusera Lifestyle<br />
                Mumbai, Maharashtra, India<br />
                <a href="mailto:semilr@hotmail.com" className="text-charcoal underline-offset-4 hover:underline">semilr@hotmail.com</a> · <a href="https://wa.me/919819345550" className="text-charcoal underline-offset-4 hover:underline">+91 98193 45550</a>
              </p>
              <p>
                We acknowledge every grievance within 48 hours and aim to resolve within 15 days.
              </p>
            </Section>

            <Section title="Changes to this policy.">
              <p>
                If we change the way we handle your data, we will update this page and revise the date at the top. Material changes will also be communicated by email to anyone on the newsletter list.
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
