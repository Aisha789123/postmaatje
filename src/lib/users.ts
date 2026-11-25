import { db } from "./db";
import { hashPassword } from "./password";

export async function createUser(email: string, password: string): Promise<boolean> {
  if (await db.user.findUnique({ where: { email } })) return false;
  await db.user.create({ data: { email, passwordHash: await hashPassword(password) } });
  return true;
}
