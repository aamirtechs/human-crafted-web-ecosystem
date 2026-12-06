import Link from "next/link";
import ReconTable from "../components/ReconTable";

const EXCEPTIONS = [
  {
    item: "Amazon purchase, $118.73",
    suggestion: "No receipt on file. Suggested: ask the client, hold in suspense.",
    age: "2 days",
  },
  {
    item: "Check 1043, $850.00",
    suggestion: "Payee not identified. Suggested: match against the two open bills near this amount, confirm with the client.",
    age: "1 day",
  },
  {
    item: "Duplicate charge, fuel, $64.20",
    suggestion: "Same amount, same day, two cards. Suggested: second charge is a refund pending, watch for 3 days before posting.",
    age: "4 hours",
  },
];

const INTEGRATIONS = [
  { name: "QuickBooks Online", detail: "Two-way sync of chart of accounts, bills, and journal entries" },
  { name: "Xero", detail: "Bank transactions, invoices, and manual journals" },
  { name: "Bank and card feeds", detail: "11,000 institutions through our feed providers, plus OFX and CSV upload" },
  { name: "Gusto", detail: "Payroll totals posted by department, not by employee" },
  { name: "Square and Stripe", detail: "Daily deposits split into sales, tax, and fees" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: a plain claim, then the work itself as the visual. */}
      <section className="hero wrap">
        <p className="eyebrow">Bookkeeping automation for firms</p>
        <h1>Month-end close, posted by the fifth.</h1>
        <p className="lede">
          Ledgerline connects to your clients' bank feeds, matches
          transactions to the ledger, and posts the routine entries on its
          own. What it cannot match with confidence, it queues as an
          exception with a suggested treatment. Your staff review the
          exceptions. That is the whole division of labor.
        </p>
        <div className="hero-actions">
          <Link href="/pricing" className="btn btn-primary">
            Start a 30-day trial
          </Link>
          <Link href="#how-matching-works" className="text-link">
            How matching works
          </Link>
        </div>
        <p className="hero-figure-note">
          Last quarter, across all connected accounts, Ledgerline matched or
          posted <span className="mono">96.4%</span> of transactions without a
          human touching them. The method is published. See the footer of
          this page for where.
        </p>
        <ReconTable />
      </section>

      {/* 01 How matching works */}
      <section className="section wrap" id="how-matching-works">
        <div className="section-head">
          <span className="section-no mono">01</span>
          <h2>How matching works</h2>
        </div>
        <dl className="steps">
          <div>
            <dt>Connect the file</dt>
            <dd>
              Bank feeds, the accounting platform, and the payment processors
              for each client. Setup for a typical file takes under an hour,
              and the chart of accounts is read, never rewritten.
            </dd>
          </div>
          <div>
            <dt>Matching runs nightly</dt>
            <dd>
              Each transaction is matched against open bills, recurring
              patterns, and the client's own posting history. A match needs a
              stated reason, which is stored with the entry. If you open any
              posted transaction, you can read why it went where it went.
            </dd>
          </div>
          <div>
            <dt>Exceptions wait for a person</dt>
            <dd>
              Anything below the confidence threshold stops. It appears in
              the exception queue with the evidence Ledgerline found and a
              suggested treatment. A person accepts, edits, or rejects the
              suggestion. The system learns from the decision, per client,
              never across clients.
            </dd>
          </div>
        </dl>

        <div className="exceptions" id="exceptions">
          <h3>What the exception queue looks like on a Tuesday</h3>
          <div className="table-scroll" tabIndex={0} aria-label="Sample exception queue, scrollable">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">What Ledgerline found and suggests</th>
                  <th scope="col" className="num">Waiting</th>
                </tr>
              </thead>
              <tbody>
                {EXCEPTIONS.map((row) => (
                  <tr key={row.item}>
                    <td>{row.item}</td>
                    <td>{row.suggestion}</td>
                    <td className="num mono">{row.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="table-note">
            In a firm with 40 client files, the queue runs about 25 items a
            day across all clients. Most take under a minute. A few are the
            actual job, and they should be.
          </p>
        </div>
      </section>

      {/* 02 The boundary */}
      <section className="section wrap">
        <div className="section-head">
          <span className="section-no mono">02</span>
          <h2>What it will not do</h2>
        </div>
        <div className="two-col">
          <p>
            Automation in bookkeeping fails in one specific way: it gets
            confident about things that are not pattern problems. Ledgerline
            is built to stop at that line, and the line is written down.
          </p>
          <ul className="plain-list">
            <li>It will not guess a payee from an amount alone.</li>
            <li>It will not decide whether a charge is deductible, personal, or a loan to the owner. It flags the pattern and asks.</li>
            <li>It will not post adjusting or year-end entries. Those are prepared for review and never posted unreviewed.</li>
            <li>It will not move a transaction to make a reconciliation balance. An unbalanced file stays unbalanced and visible.</li>
            <li>It will not learn across clients. What a restaurant's deposits look like never informs a law firm's file.</li>
          </ul>
        </div>
      </section>

      {/* 03 Proof */}
      <section className="section wrap">
        <div className="section-head">
          <span className="section-no mono">03</span>
          <h2>Proof, in the form firms ask for</h2>
        </div>
        <div className="two-col">
          <div>
            <p>
              The published auto-match rate for the trailing quarter is{" "}
              <span className="mono">96.4%</span>, measured across all
              connected accounts, counting a transaction as matched only when
              the posted entry survived the firm's review unchanged. The full
              method, including what counts as an exception, is documented
              and linked in the footer. If a vendor will not show you this
              arithmetic, ask why before you ask the price.
            </p>
            <p>
              <span className="mono">340</span> firms run their client files
              on Ledgerline. Two of them, with permission, describe it here.
              The rest are under the same NDA your firm would sign.
            </p>
          </div>
          <blockquote className="quote">
            <p>
              "We lost our senior bookkeeper in March and I expected to lose
              clients by June. Ledgerline took the matching off my desk, and
              my remaining staff spend their time on the eight or nine real
              questions in each file. Close went from the twelfth to the
              fourth. I hired again in September, into a different job than
              the one I lost."
            </p>
            <footer>
              Dana Whitfield, Whitfield Bookkeeping, Tulsa.{" "}
              <span className="mono">41</span> client files.
            </footer>
          </blockquote>
        </div>
      </section>

      {/* 04 Integrations */}
      <section className="section wrap" id="integrations">
        <div className="section-head">
          <span className="section-no mono">04</span>
          <h2>What it connects to</h2>
        </div>
        <div className="table-scroll" tabIndex={0} aria-label="Integrations table, scrollable">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">System</th>
                <th scope="col">What moves</th>
              </tr>
            </thead>
            <tbody>
              {INTEGRATIONS.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 05 Security, summary */}
      <section className="section wrap" id="security">
        <div className="section-head">
          <span className="section-no mono">05</span>
          <h2>Security, stated plainly</h2>
        </div>
        <div className="two-col">
          <p>
            Bank credentials are handled by the feed providers and are never
            stored by Ledgerline. Access inside your firm is per staff member
            and per client file, and every view of a client file is logged.
            Data is retained while the file is active and deleted 90 days
            after a file is closed, exports included.
          </p>
          <p>
            Ledgerline Systems holds a SOC 2 Type II report, available under
            NDA from the security page, along with the data processing
            addendum your firm will ask for before the trial, as it should.
          </p>
        </div>
      </section>

      {/* Closing action */}
      <section className="cta-band wrap">
        <h2>Run one client file through it. The messiest one you have.</h2>
        <p>
          A trial is a real file, connected and matched for 30 days, with the
          exception queue reviewed by your own staff. If the queue is longer
          than your current process, you will know in a week and owe nothing.
        </p>
        <Link href="/pricing" className="btn btn-primary">
          See pricing and start
        </Link>
      </section>
    </>
  );
}
