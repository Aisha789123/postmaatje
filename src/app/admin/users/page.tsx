import { UserActions } from "@/components/admin/user-actions";
import { listUsers } from "@/lib/admin";
import { requireAdmin } from "@/lib/admin-access";
import { adminText } from "@/messages/admin";

export default async function AdminUsersPage() {
  const [admin, users] = await Promise.all([requireAdmin(), listUsers()]);
  const text = adminText.users;

  return (
    <ul className="grid gap-3 lg:grid-cols-2">
      {users.map((user) => (
        <li key={user.id} className="panel space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="me-auto font-bold break-all">{user.email}</p>
            {user.role === "ADMIN" && <Badge>{text.admin}</Badge>}
            <Badge warn={Boolean(user.blockedAt)}>
              {user.blockedAt ? text.blocked : text.activeStatus}
            </Badge>
          </div>
          <dl className="grid grid-cols-3 gap-2 text-base">
            <Detail label={text.joined} value={date(user.createdAt)} />
            <Detail
              label={text.active}
              value={user.lastActiveAt ? date(user.lastActiveAt) : text.never}
            />
            <Detail label={text.letters} value={String(user._count.letters)} />
          </dl>
          {user.id === admin?.id ? (
            <p className="text-muted">{text.you}</p>
          ) : (
            <UserActions id={user.id} blocked={Boolean(user.blockedAt)} />
          )}
        </li>
      ))}
    </ul>
  );
}

function Badge({ children, warn }: { children: React.ReactNode; warn?: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-0.5 text-base font-bold ${warn ? "bg-urgent-soft text-urgent" : "bg-primary-soft text-primary"}`}
    >
      {children}
    </span>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="font-bold">{value}</dd>
    </div>
  );
}

function date(value: Date) {
  return value.toLocaleDateString("nl-NL", { dateStyle: "medium", timeZone: "Europe/Amsterdam" });
}
