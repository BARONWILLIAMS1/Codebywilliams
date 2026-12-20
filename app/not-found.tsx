import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-mark">CBW<span>.</span></div>
      <p className="section-kicker">404 / PAGE NOT FOUND</p>
      <h1>This page took<br /><em>a wrong turn.</em></h1>
      <p>The address may have changed or the page may no longer exist.</p>
      <div className="not-found-actions">
        <Link className="cta-button" href="/">BACK TO HOME ↗</Link>
        <Link href="/contact">LET'S TALK</Link>
      </div>
    </main>
  );
}
