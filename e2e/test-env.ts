import { config } from "dotenv";

export const testEnv = config({ path: ".env.test", processEnv: {}, quiet: true }).parsed!;

if (!new URL(testEnv.DATABASE_URL).pathname.endsWith("_test")) {
  throw new Error("Tests may only run against a test database.");
}
