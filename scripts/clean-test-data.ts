import "dotenv/config";
import { db } from "@/lib/db";

// Removes what earlier test runs left in the development database: accounts on @example.com
// (their letters, deadlines and files go with them), their contact messages and admin log lines.
const testEmails = { endsWith: "@example.com" };

async function main() {
  const users = await db.user.deleteMany({ where: { email: testEmails } });
  const messages = await db.contactMessage.deleteMany({ where: { email: testEmails } });
  const log = await db.adminLog.deleteMany({ where: { adminEmail: testEmails } });
  console.log(
    `Removed ${users.count} test accounts with their letters, ${messages.count} messages and ${log.count} log lines.`,
  );
}

main().finally(() => db.$disconnect());
