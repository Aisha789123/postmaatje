import Link from "next/link";
import { UserActions } from "@/components/admin/user-actions";
import { listUsers, parseUserQuery, type UserQuery, type UserSort } from "@/lib/admin";
import { requireAdmin } from "@/lib/admin-access";
import { fill } from "@/lib/format";
import { adminText } from "@/messages/admin";

const text = adminText.users;

type User = Awaited<ReturnType<typeof listUsers>>["users"][number];

const columns: { sort: UserSort; label: string }[] = [
  { sort: "email", label: text.email },
  { sort: "createdAt", label: text.joined },
  { sort: "lastActiveAt", label: text.active },
  { sort: "letters", label: text.letters },
  { sort: "status", label: text.status },
];

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = parseUserQuery(await searchParams);
  const [admin, { users, total, pages }] = await Promise.all([requireAdmin(), listUsers(query)]);

  return (
    <div className="space-y-6">
      <form className="flex flex-wrap items-end gap-3" role="search">
        <label className="min-w-0 flex-1 basis-64">
          <span className="label">{text.search}</span>
          <input type="search" name="q" defaultValue={query.q} className="field" />
        </label>
        <label>
          <span className="label">{text.filter}</span>
          <select name="status" defaultValue={query.status} className="field">
            {(["all", "active", "blocked"] as const).map((status) => (
              <option key={status} value={status}>
                {text.filters[status]}
              </option>
            ))}
          </select>
        </label>
        <input type="hidden" name="sort" value={query.sort} />
        <input type="hidden" name="dir" value={query.dir} />
        <button type="submit" className="button min-h-12 py-2">
          {text.searchButton}
        </button>
      </form>

      <p className="font-bold">{fill(text.count, { n: total })}</p>

      {users.length === 0 ? (
        <p className="panel">{text.none}</p>
      ) : (
        <>
          <table className="hidden w-full overflow-visible rounded-2xl border border-line bg-white text-base md:table">
            <thead>
              <tr className="border-b border-line text-start">
                {columns.map((column) => (
                  <SortHeader key={column.sort} query={query} {...column} />
                ))}
                <th scope="col" className="px-4 py-3">
                  <span className="sr-only">{text.actions}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-bold break-all">
                    {user.email}
                    {user.role === "ADMIN" && (
                      <span className="ms-2">
                        <Badge>{text.admin}</Badge>
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{date(user.createdAt)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{lastActive(user)}</td>
                  <td className="px-4 py-3 tabular-nums">{user._count.letters}</td>
                  <td className="px-4 py-3">
                    <Status user={user} />
                  </td>
                  <td className="px-4 py-3 text-end">
                    <Actions user={user} self={user.id === admin?.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="divide-y divide-line rounded-2xl border border-line bg-white md:hidden">
            {users.map((user) => (
              <li key={user.id} className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="font-bold break-all">{user.email}</p>
                  <p className="text-sm text-muted">
                    {date(user.createdAt)} · {lastActive(user)} · {user._count.letters}{" "}
                    {text.letters.toLowerCase()}
                  </p>
                  <Status user={user} />
                </div>
                <Actions user={user} self={user.id === admin?.id} />
              </li>
            ))}
          </ul>
        </>
      )}

      <Pagination query={query} pages={pages} />
    </div>
  );
}

function link(query: UserQuery, changes: Partial<UserQuery>) {
  const next = { ...query, ...changes };
  const params = new URLSearchParams({
    ...(next.q && { q: next.q }),
    ...(next.status !== "all" && { status: next.status }),
    sort: next.sort,
    dir: next.dir,
    ...(next.page > 1 && { page: String(next.page) }),
  });
  return `/admin/users?${params}`;
}

function SortHeader({ query, sort, label }: { query: UserQuery; sort: UserSort; label: string }) {
  const active = query.sort === sort;
  const dir = active && query.dir === "asc" ? "desc" : "asc";
  return (
    <th
      scope="col"
      aria-sort={active ? (query.dir === "asc" ? "ascending" : "descending") : undefined}
      className="px-4 py-3 text-start"
    >
      <Link
        href={link(query, { sort, dir, page: 1 })}
        className="inline-flex items-center gap-1 font-bold text-ink no-underline hover:underline"
      >
        {label}
        <span aria-hidden="true" className={active ? "text-primary" : "text-line"}>
          {active && query.dir === "asc" ? "▲" : "▼"}
        </span>
        <span className="sr-only">{fill(text.sortBy, { column: label })}</span>
      </Link>
    </th>
  );
}

function Pagination({ query, pages }: { query: UserQuery; pages: number }) {
  if (pages <= 1) return null;
  return (
    <nav
      aria-label={fill(text.page, { page: query.page, pages })}
      className="flex items-center gap-4"
    >
      {query.page > 1 && (
        <Link href={link(query, { page: query.page - 1 })} className="button-quiet">
          {text.previous}
        </Link>
      )}
      <span>{fill(text.page, { page: query.page, pages })}</span>
      {query.page < pages && (
        <Link href={link(query, { page: query.page + 1 })} className="button-quiet">
          {text.next}
        </Link>
      )}
    </nav>
  );
}

function Actions({ user, self }: { user: User; self: boolean }) {
  if (self) return <span className="text-sm text-muted">{text.you}</span>;
  return <UserActions id={user.id} email={user.email} blocked={Boolean(user.blockedAt)} />;
}

function Status({ user }: { user: User }) {
  return user.blockedAt ? (
    <Badge warn>{text.blocked}</Badge>
  ) : (
    <span className="text-sm text-calm">{text.activeStatus}</span>
  );
}

function Badge({ children, warn }: { children: React.ReactNode; warn?: boolean }) {
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-sm font-bold ${warn ? "bg-urgent-soft text-urgent" : "bg-primary-soft text-primary"}`}
    >
      {children}
    </span>
  );
}

function lastActive(user: User) {
  return user.lastActiveAt ? date(user.lastActiveAt) : text.never;
}

function date(value: Date) {
  return value.toLocaleDateString("nl-NL", { dateStyle: "medium", timeZone: "Europe/Amsterdam" });
}
