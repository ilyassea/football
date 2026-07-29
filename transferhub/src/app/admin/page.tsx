import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { verifyAdminToken } from "@/lib/auth";
import { GlassCard, SectionHeading, Badge } from "@/components/ui/GlassCard";
import { db } from "@/data";
import { formatFee } from "@/lib/format";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("th_admin")?.value;
  if (!token) redirect("/admin/login");

  let session: { email: string; role: string; sub: string };
  try {
    session = await verifyAdminToken(token);
  } catch {
    redirect("/admin/login");
  }

  const confirmed = db.getConfirmedTransfers();
  const totalFees = confirmed.reduce((s, t) => s + (t.fee ?? 0), 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Control center"
          title="Admin dashboard"
          subtitle={`Signed in as ${session.email} · role ${session.role}`}
        />
        <AdminLogoutButton />
      </div>

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Transfers" value={String(confirmed.length)} />
        <Metric label="Players" value={String(db.players.length)} />
        <Metric label="Clubs" value={String(db.clubs.length)} />
        <Metric label="Fees tracked" value={formatFee(totalFees)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard hover={false}>
          <h3 className="mb-4 font-[family-name:var(--font-display)] text-lg font-bold">
            Role permissions
          </h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <Badge tone="success">admin</Badge> Full CRUD, users, API keys, publishing
            </li>
            <li>
              <Badge tone="info">editor</Badge> Create/edit transfers, rumours, Why? copy
            </li>
            <li>
              <Badge>viewer</Badge> Read-only analytics
            </li>
          </ul>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className="mb-4 font-[family-name:var(--font-display)] text-lg font-bold">
            Security checklist
          </h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>✓ HttpOnly JWT cookie sessions</li>
            <li>✓ CSRF double-submit token on login</li>
            <li>✓ Rate limiting on auth + public APIs</li>
            <li>✓ Zod input validation + XSS sanitization</li>
            <li>✓ SQL injection N/A (typed data layer; use parameterized ORM in prod)</li>
            <li>✓ Secrets via environment variables</li>
            <li>✓ Structured error logging (server console)</li>
          </ul>
        </GlassCard>

        <GlassCard hover={false} className="lg:col-span-2">
          <h3 className="mb-4 font-[family-name:var(--font-display)] text-lg font-bold">
            Content snapshot
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-[var(--text-dim)]">
                <tr>
                  <th className="pb-3 font-medium">Transfer</th>
                  <th className="pb-3 font-medium">Fee</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Why reasons</th>
                </tr>
              </thead>
              <tbody>
                {confirmed.slice(0, 8).map((t) => {
                  const player = db.getPlayer(t.playerId);
                  return (
                    <tr key={t.id} className="border-t border-[var(--border)]">
                      <td className="py-3">
                        <Link href={`/transfers/${t.id}`} className="hover:text-[var(--accent)]">
                          {player?.name}
                        </Link>
                      </td>
                      <td className="py-3">{formatFee(t.fee)}</td>
                      <td className="py-3">{t.status}</td>
                      <td className="py-3 text-[var(--text-muted)]">
                        {t.why.reasons.slice(0, 2).join(", ")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <GlassCard className="p-4" hover={false}>
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">{label}</div>
      <div className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--accent)]">
        {value}
      </div>
    </GlassCard>
  );
}
