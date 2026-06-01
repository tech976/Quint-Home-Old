import Container from "@/components/shared/container";
import PageHeader from "@/components/shared/page-header";
import Button from "@/components/shared/button";

export const metadata = {
  title: "Subscribe & Save",
  description:
    "A refill arrives before you run out. 10% off, free India shipping, and the freedom to skip, swap, or pause at any time.",
};

export default function SubscriptionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Subscribe & Save"
        title="Fragrance, on a schedule worth keeping."
        intro="Choose a scent, choose a cadence, and a refill arrives before you run out. Ten percent off, free India shipping, and the freedom to skip, swap, or pause at any time."
      />

      {/* How it works */}
      <section className="bg-stardust section-padding">
        <Container>
          <div className="max-w-xl">
            <span className="eyebrow">How it works</span>
            <h2 className="font-display mt-4 text-[26px] md:text-[34px] leading-[1.15] tracking-[-0.012em]">
              Three quiet decisions.
            </h2>
          </div>

          <ol className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            <Step
              n="01"
              title="Choose your scent."
              body="Any standard or Hotel Credential fragrance oil. Mix and match across your home — entryway, living room, primary bedroom."
            />
            <Step
              n="02"
              title="Choose your cadence."
              body="Thirty, sixty, or ninety days between refills. Most rooms settle into a sixty-day rhythm after the first month."
            />
            <Step
              n="03"
              title="Adjust as you go."
              body="Skip a delivery, swap to a new scent for the season, pause when you're travelling, cancel any time — all from your account."
            />
          </ol>
        </Container>
      </section>

      {/* Benefit strip */}
      <section className="section-padding">
        <Container>
          <span className="eyebrow">What you receive</span>
          <h2 className="font-display mt-4 text-[26px] md:text-[34px] leading-[1.15] tracking-[-0.012em] max-w-2xl">
            A standing arrangement, not a contract.
          </h2>

          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 max-w-4xl">
            <Benefit
              title="Ten percent off every refill"
              body="Applied automatically on each shipment, for as long as the subscription is active."
            />
            <Benefit
              title="Complimentary India shipping"
              body="On every recurring order — no minimums, no surprises at checkout."
            />
            <Benefit
              title="Auto-pause when you travel"
              body="Set a return date and we'll resume the cadence when you're back. The house should never run out — or pile up."
            />
            <Benefit
              title="Easy scent rotation"
              body="Move from a winter oud to a monsoon vetiver in a single click. Your cadence stays, the fragrance changes."
            />
          </div>
        </Container>
      </section>

      {/* Eligible products */}
      <section className="bg-stardust section-padding">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-7">
              <span className="eyebrow">Eligible products</span>
              <h2 className="font-display mt-4 text-[26px] md:text-[34px] leading-[1.15] tracking-[-0.012em]">
                Every fragrance oil we make.
              </h2>
              <p className="mt-6 text-[14px] md:text-[15px] leading-[1.7] text-charcoal-soft max-w-xl">
                The full standard range and the Hotel Credential collection are
                both eligible — including the scents drawn from the lobbies and
                spas of the houses we admire. Diffusers are a one-time purchase;
                the subscription applies to the oil that refills them.
              </p>
              <div className="mt-8">
                <Button href="/shop?category=oil" variant="primary">
                  Browse fragrances
                </Button>
              </div>
            </div>

            <div className="md:col-span-5 border-l border-line md:pl-12">
              <span className="eyebrow">A note on cadence</span>
              <p className="mt-4 font-display text-[18px] leading-[1.5] tracking-[-0.005em] text-charcoal">
                One 100ml oil scents a 400 sq ft room for sixty to one hundred
                and twenty days, depending on intensity and run-time. Sixty days
                is our quiet default.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <Container size="narrow">
          <span className="eyebrow">Questions answered</span>
          <h2 className="font-display mt-4 text-[26px] md:text-[34px] leading-[1.15] tracking-[-0.012em]">
            The fine print, in plain English.
          </h2>

          <dl className="mt-12 divide-y divide-line border-t border-b border-line">
            <Faq
              q="When does the first refill arrive?"
              a="The first oil ships within two business days of purchase. The second arrives at your chosen cadence — thirty, sixty, or ninety days later. You'll receive a quiet email three days before each subsequent shipment, in case you want to skip or change anything."
            />
            <Faq
              q="Can I subscribe to more than one scent at a time?"
              a="Yes — most of our customers run a different scent in each room, on independent cadences. Each subscription is managed separately from your account."
            />
            <Faq
              q="What happens if I'm not home for a delivery?"
              a="Our courier partners attempt redelivery twice and hold the package at a local hub for collection. You can also pause the subscription and set a return date if you'll be away for a stretch."
            />
            <Faq
              q="How do I change scents mid-subscription?"
              a="From your account, choose the active subscription and select Swap. The change applies to the next scheduled shipment; the cadence stays put."
            />
            <Faq
              q="Is there a minimum commitment?"
              a="None. Cancel before the next shipment processes and there's nothing further to pay. The discount applies to every refill you actually receive."
            />
          </dl>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="bg-stardust section-padding">
        <Container size="narrow" className="text-center">
          <span className="eyebrow">Begin</span>
          <h2 className="font-display mt-4 text-[28px] md:text-[36px] leading-[1.15] tracking-[-0.012em]">
            Start a subscription.
          </h2>
          <p className="mt-6 text-[14px] md:text-[15px] leading-[1.7] text-charcoal-soft max-w-lg mx-auto">
            Choose a fragrance to begin. The cadence, and everything after,
            stays in your hands.
          </p>
          <div className="mt-8">
            <Button href="/shop?category=oil" variant="primary" size="lg">
              Choose a fragrance
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <li className="list-none">
      <span className="eyebrow text-clay">{n}</span>
      <h3 className="font-display mt-3 text-[20px] md:text-[22px] leading-[1.25] tracking-[-0.005em]">
        {title}
      </h3>
      <p className="mt-3 text-[14px] leading-[1.7] text-charcoal-soft">
        {body}
      </p>
    </li>
  );
}

function Benefit({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-display text-[18px] leading-[1.3] tracking-[-0.005em]">
        {title}
      </h3>
      <p className="mt-2 text-[13px] md:text-[14px] leading-[1.7] text-charcoal-soft">
        {body}
      </p>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div className="py-7 md:py-8 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 md:gap-10">
      <dt className="font-display text-[17px] md:text-[18px] leading-[1.35]">
        {q}
      </dt>
      <dd className="text-[14px] leading-[1.75] text-charcoal-soft">{a}</dd>
    </div>
  );
}
