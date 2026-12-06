import Link from "next/link";

const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Product",
    links: [
      { href: "/#how-matching-works", label: "How matching works" },
      { href: "/pricing", label: "Pricing" },
      { href: "/#exceptions", label: "The exception queue" },
      { href: "/#integrations", label: "Integrations" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/customers", label: "Customers" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/#security", label: "Security and data handling" },
      { href: "/status", label: "System status" },
      { href: "/method", label: "How we measure the match rate" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/dpa", label: "Data processing addendum" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-id">
            <p className="wordmark">Ledgerline</p>
            <p className="footer-note">
              Bookkeeping automation for firms. Ledgerline is a software
              product, not an accounting firm. It does not give tax advice and
              it does not file anything on your behalf.
            </p>
            <p className="footer-figure">
              <span className="mono">340</span> firms ·{" "}
              <span className="mono">96.4%</span> published auto-match rate,
              trailing quarter
            </p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h3>{col.heading}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} Ledgerline Systems, Inc.</span>
          <span className="mono">SOC 2 Type II, report available under NDA</span>
        </div>
      </div>
    </footer>
  );
}
