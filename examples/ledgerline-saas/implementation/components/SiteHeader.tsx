import Link from "next/link";

const NAV = [
  { href: "/", label: "Product" },
  { href: "/pricing", label: "Pricing" },
  { href: "/#how-matching-works", label: "How matching works" },
  { href: "/#security", label: "Security" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="wordmark" aria-label="Ledgerline home">
          Ledgerline
        </Link>
        <nav className="main-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <Link href="/signin" className="sign-in">
            Sign in
          </Link>
          <Link href="/pricing" className="btn btn-primary">
            Start a trial
          </Link>
        </div>
      </div>
    </header>
  );
}
