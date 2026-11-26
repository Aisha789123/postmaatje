import { execSync } from "node:child_process";
import { testEnv } from "./test-env";

// Every run starts from an empty test database with all migrations applied. test-env.ts makes
// sure this can only ever point at a database whose name ends in "_test".
export default function globalSetup() {
  const run = (command: string, input?: string) =>
    execSync(command, {
      env: { ...process.env, ...testEnv },
      input,
      stdio: ["pipe", "ignore", "inherit"],
    });
  run("npx prisma db execute --stdin", "DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
  run("npx prisma migrate deploy");
}
