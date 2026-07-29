import Link from "next/link";
import { APP_NAME, APP_TAGLINE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-elevated)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <div className="font-[family-name:var(--font-display)] text-2xl font-bold">
            {APP_NAME}
          </div>
          <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">{APP_TAGLINE}</p>
          <p className="mt-4 text-xs text-[var(--text-dim)]">
            Demo dataset for product UX. Swap in API-Football, Sportmonks, or licensed market-value
            providers via the adapters in <code className="text-[var(--accent)]">src/lib/api</code>.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Explore</h4>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li><Link href="/search">All transfers</Link></li>
            <li><Link href="/rumours">Rumours desk</Link></li>
            <li><Link href="/records">All-time records</Link></li>
            <li><Link href="/calendar">Window calendar</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold">Product</h4>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li><Link href="/favorites">Favorites & alerts</Link></li>
            <li><Link href="/admin">Admin dashboard</Link></li>
            <li><Link href="/docs">API & integration docs</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] px-4 py-4 text-center text-xs text-[var(--text-dim)]">
        © {new Date().getFullYear()} {APP_NAME}. Built for football fans who want the story, not just the fee.
      </div>
    </footer>
  );
}
