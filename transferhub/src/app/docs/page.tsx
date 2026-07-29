import { GlassCard, SectionHeading } from "@/components/ui/GlassCard";

export const metadata = { title: "Docs" };

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 md:px-6">
      <SectionHeading
        eyebrow="Documentation"
        title="TransferHub architecture"
        subtitle="Production-oriented Next.js app with a mock data layer ready for football APIs."
      />

      <GlassCard hover={false} className="prose-invert space-y-4 text-sm leading-relaxed text-[var(--text-muted)]">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text)]">
          Stack
        </h3>
        <p>
          Next.js App Router · TypeScript · Tailwind CSS v4 · Framer Motion · Recharts · Zustand ·
          Zod · Jose (JWT)
        </p>

        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text)]">
          The Why? feature
        </h3>
        <p>
          Every transfer includes structured reasons (contract expired, dream club, FFP, coach
          request, etc.), narrative summary, tactical/financial notes, and source reliability.
          This is the product differentiator — not just Mbappé → Real Madrid, but why it happened.
        </p>

        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text)]">
          API integration
        </h3>
        <p>
          Set <code className="text-[var(--accent)]">FOOTBALL_API_PROVIDER=api-football</code> and{" "}
          <code className="text-[var(--accent)]">API_FOOTBALL_KEY</code> in{" "}
          <code className="text-[var(--accent)]">.env.local</code>. Adapters live in{" "}
          <code className="text-[var(--accent)]">src/lib/api/providers.ts</code>. Public routes:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>GET /api/transfers</li>
          <li>GET /api/players?id= | ?q=</li>
          <li>GET /api/clubs?id= | ?q=</li>
          <li>GET/POST/DELETE /api/admin/auth</li>
        </ul>

        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text)]">
          Security
        </h3>
        <ul className="list-disc space-y-1 pl-5">
          <li>Admin JWT in HttpOnly cookies</li>
          <li>CSRF token on login</li>
          <li>Rate limiting (in-memory; use Redis in prod)</li>
          <li>Zod schemas + sanitizeText for XSS hardening</li>
          <li>Never expose API keys to the client</li>
          <li>Security headers via next.config</li>
        </ul>

        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--text)]">
          Performance
        </h3>
        <p>
          Route-level Cache-Control, lazy client islands, skeleton CSS, pagination on search, and
          static generation for transfer detail pages.
        </p>
      </GlassCard>
    </div>
  );
}
