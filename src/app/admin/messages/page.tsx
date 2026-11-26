import Link from "next/link";
import { MessageActions } from "@/components/admin/message-actions";
import { listMessages, messageFilters, parseMessageFilter } from "@/lib/admin";
import { adminText } from "@/messages/admin";

const text = adminText.messages;

export default async function AdminMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const filter = parseMessageFilter((await searchParams).status);
  const messages = await listMessages(filter);

  return (
    <div className="space-y-6">
      <nav aria-label={text.filter}>
        <ul className="inline-flex rounded-xl border-2 border-line bg-white p-1">
          {messageFilters.map((option) => (
            <li key={option}>
              <Link
                href={`/admin/messages?status=${option}`}
                aria-current={option === filter ? "page" : undefined}
                className="inline-flex min-h-10 items-center rounded-lg px-4 font-bold text-primary no-underline hover:bg-primary-soft aria-[current=page]:bg-primary aria-[current=page]:text-white"
              >
                {text.filters[option]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {messages.length === 0 ? (
        <p className="panel">{text.empty}</p>
      ) : (
        <ul className="grid gap-3 lg:grid-cols-2">
          {messages.map((message) => (
            <li
              key={message.id}
              className={`panel space-y-3 ${message.handledAt ? "opacity-75" : ""}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary-soft px-3 py-0.5 text-base font-bold text-primary">
                  {message.kind === "ORGANIZATION" ? text.organization : text.contact}
                </span>
                <span className="text-base font-bold">
                  {message.handledAt ? text.handled : text.open}
                </span>
                <span className="ms-auto text-base text-muted">
                  {text.received}{" "}
                  {message.createdAt.toLocaleString("nl-NL", {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "Europe/Amsterdam",
                  })}
                </span>
              </div>
              <p className="break-words">
                <span className="font-bold">{text.from}:</span> {message.name}
                {message.organization && `, ${message.organization}`} &lt;{message.email}&gt;
              </p>
              <p className="whitespace-pre-line">{message.message}</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${message.email}?subject=${encodeURIComponent(text.replySubject)}`}
                  className="button min-h-12 px-5 py-2 text-base"
                >
                  {text.reply}
                </a>
                <MessageActions id={message.id} handled={Boolean(message.handledAt)} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
