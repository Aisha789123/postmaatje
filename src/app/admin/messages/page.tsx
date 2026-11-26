import { MessageActions } from "@/components/admin/message-actions";
import { listMessages } from "@/lib/admin";
import { adminText } from "@/messages/admin";

export default async function AdminMessagesPage() {
  const messages = await listMessages();
  const text = adminText.messages;
  if (messages.length === 0) return <p className="panel">{text.empty}</p>;

  return (
    <ul className="grid gap-3 lg:grid-cols-2">
      {messages.map((message) => (
        <li key={message.id} className={`panel space-y-3 ${message.handledAt ? "opacity-75" : ""}`}>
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
          <MessageActions id={message.id} handled={Boolean(message.handledAt)} />
        </li>
      ))}
    </ul>
  );
}
