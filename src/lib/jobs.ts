import { db } from "./db";
import { fill, formatDate } from "./format";
import { defaultLanguage, isLanguageCode } from "./languages";
import { mailEnabled, sendMail } from "./mail";
import { pushEnabled, sendPush } from "./push";
import { fileRetentionDays } from "./retention";
import { messages } from "@/messages";

const reminderDays = 3;

// Sends one reminder per deadline, a few days before it. Run once a day.
export async function sendReminders(now = new Date()): Promise<number> {
  const today = new Date(now.toISOString().slice(0, 10));
  const deadlines = await db.deadline.findMany({
    where: {
      remindedAt: null,
      date: { gte: today, lte: new Date(today.getTime() + reminderDays * 86_400_000) },
      letter: { status: { not: "DONE" } },
    },
    include: { letter: { include: { user: true } } },
  });

  for (const deadline of deadlines) {
    const { letter } = deadline;
    const language = isLanguageCode(letter.language) ? letter.language : defaultLanguage;
    const t = messages[language];
    const values = {
      subject: letter.subject,
      label: deadline.label,
      date: formatDate(deadline.date.toISOString(), language),
      url: `${process.env.APP_URL}/letters/${letter.id}`,
    };
    if (pushEnabled()) {
      await sendPush(letter.userId, {
        title: fill(t.reminder.title, values),
        body: fill(t.reminder.body, values),
        url: `/letters/${letter.id}`,
      });
    }
    if (mailEnabled() && letter.user.emailReminders) {
      await sendMail(
        letter.user.email,
        fill(t.reminder.mailSubject, values),
        fill(t.reminder.mailText, values),
      );
    }
    await db.deadline.update({ where: { id: deadline.id }, data: { remindedAt: now } });
  }
  return deadlines.length;
}

export async function deleteOldFiles(now = new Date()): Promise<number> {
  const before = new Date(now.getTime() - fileRetentionDays() * 86_400_000);
  const { count } = await db.letterFile.deleteMany({ where: { createdAt: { lt: before } } });
  return count;
}
