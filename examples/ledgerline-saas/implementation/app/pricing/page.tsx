import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing: Ledgerline",
  description:
    "Ledgerline pricing is per client file: Practice $189 a month for 25 files, Studio $420 for 75, Firm $890 for 200. The math for a 38-file firm is worked on this page.",
};

const TIERS = [
  {
    name: "Practice",
    price: "189",
    files: "25",
    extra: "7.00",
    seats: "3 included, then $15",
    support: "Email, answered within one business day",
  },
  {
    name: "Studio",
    price: "420",
    files: "75",
    extra: "5.50",
    seats: "Unlimited",
    support: "Email and chat, within four business hours",
  },
  {
    name: "Firm",
    price: "890",
    files: "200",
    extra: "4.00",
    seats: "Unlimited",
    support: "Named support contact, within one hour in business hours",
  },
];

const INCLUDED = [
  "Bank and card feeds for every client file",
  "Nightly matching with a stored reason on every posted entry",
  "The exception queue, with suggested treatments",
  "QuickBooks Online and Xero sync",
  "Per-file access controls and a full view log",
  "Month-to-month billing. No annual contract, no setup fee",
];

const FAQS = [
  {
    q: "What counts as a client file?",
    a: "One set of books for one business entity, on one accounting platform. A client with two LLCs on two files is two files. A client you only do payroll for is not a file until bookkeeping is connected.",
  },
  {
    q: "What happens in a heavy month?",
    a: "Files are counted by the number active at any point in the month, not by transaction volume. A December spike in transactions costs nothing extra. A new client onboarded mid-month counts from the month they are connected.",
  },
  {
    q: "Can we pass the cost to clients?",
    a: "Most firms do, as a technology line on the client's invoice. The per-file structure exists for exactly that. What you charge is your decision; the invoice export names the per-file rate so the arithmetic is visible to the client too.",
  },
  {
    q: "What does the trial include?",
    a: "One real client file, fully connected, matched nightly for 30 days, with your staff working the exception queue. If you cancel, the file's data is exported and then deleted on the standard 90-day schedule, or immediately on request.",
  },
  {
    q: "Do you offer annual pricing?",
    a: "No. Monthly pricing at a fair rate, kept honest by the fact that you can leave, is the arrangement we would want as buyers. The price list has changed once since 2022, by $10 on the Practice tier, with 90 days notice.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow">Pricing</p>
        <h1>Priced per client file, like the work is.</h1>
        <p className="lede">
          A firm's bookkeeping cost follows its file count, so that is what
          Ledgerline charges for. Every tier includes every feature. The
          tiers differ in volume, seats, and how fast we answer, and in
          nothing else.
        </p>
      </section>

      <section className="section wrap" aria-labelledby="tiers-heading">
        <h2 id="tiers-heading" className="visually-hidden">
          The three tiers
        </h2>
        <div className="table-scroll" tabIndex={0} aria-label="Pricing tiers table, scrollable">
          <table className="data-table tiers">
            <thead>
              <tr>
                <th scope="col">Tier</th>
                <th scope="col" className="num">Per month</th>
                <th scope="col" className="num">Client files included</th>
                <th scope="col" className="num">Each extra file</th>
                <th scope="col">Staff seats</th>
                <th scope="col">Support</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map((tier) => (
                <tr key={tier.name}>
                  <th scope="row">{tier.name}</th>
                  <td className="num mono">${tier.price}</td>
                  <td className="num mono">{tier.files}</td>
                  <td className="num mono">${tier.extra}</td>
                  <td>{tier.seats}</td>
                  <td>{tier.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Included in every tier</h3>
        <ul className="plain-list two-col-list">
          {INCLUDED.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="section wrap" aria-labelledby="math-heading">
        <div className="section-head">
          <span className="section-no mono">Example</span>
          <h2 id="math-heading">The math for a firm with 38 client files</h2>
        </div>
        <div className="two-col">
          <div>
            <p>
              On Practice: <span className="mono">$189</span> covers the first{" "}
              <span className="mono">25</span> files. The remaining{" "}
              <span className="mono">13</span> files cost{" "}
              <span className="mono">13 x $7.00 = $91</span>. Total:{" "}
              <span className="mono">$280</span> a month.
            </p>
            <p>
              On Studio, the same firm pays <span className="mono">$420</span>{" "}
              flat and gets unlimited seats. Studio becomes the better buy at{" "}
              <span className="mono">58</span> files, or sooner if the firm has
              more than a few staff. Below that, Practice is the honest
              recommendation, and the trial signup says so at the point where
              you enter your file count.
            </p>
          </div>
          <p>
            For scale: a part-time bookkeeper at 20 hours a week costs most
            firms roughly <span className="mono">$2,400</span> a month, and
            Ledgerline does not replace that person. It replaces the part of
            her week spent matching transactions that were never ambiguous,
            which for most firms is most of it.
          </p>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="terms-heading">
        <div className="section-head">
          <span className="section-no mono">Terms</span>
          <h2 id="terms-heading">Questions firms ask before the trial</h2>
        </div>
        <dl className="faq">
          {FAQS.map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
        <div className="cta-inline">
          <Link href="/trial" className="btn btn-primary">
            Start a 30-day trial with one file
          </Link>
          <p className="table-note">
            No card required for the trial. One file, your messiest, is the
            test we would run.
          </p>
        </div>
      </section>
    </>
  );
}
