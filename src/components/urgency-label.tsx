import type { Urgency } from "@/lib/analysis";
import type { Messages } from "@/messages";

const styles: Record<Urgency, string> = {
  calm: "bg-calm-soft text-calm border-calm",
  attention: "bg-attention-soft text-attention border-attention",
  urgent: "bg-urgent-soft text-urgent border-urgent",
};

export function UrgencyLabel({
  urgency,
  t,
  explain,
}: {
  urgency: Urgency;
  t: Messages;
  explain?: boolean;
}) {
  return (
    <span
      className={`inline-flex flex-wrap items-center gap-x-2 rounded-full border-2 px-3 py-0.5 font-bold ${styles[urgency]}`}
    >
      {t.result.urgency[urgency]}
      {explain && <span className="font-normal">{t.result.urgencyText[urgency]}</span>}
    </span>
  );
}
