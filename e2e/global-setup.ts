import { execSync } from "node:child_process";
import type { FullConfig } from "@playwright/test";
import { testEnv } from "./test-env";

// Every run starts from an empty test database with all migrations applied. test-env.ts makes
// sure this can only ever point at a database whose name ends in "_test".
// Then the main pages are requested once, so the first tests do not wait for compiling.
export default async function globalSetup(config: FullConfig) {
  const run = (command: string, input?: string) =>
    execSync(command, {
      env: { ...process.env, ...testEnv },
      input,
      stdio: ["pipe", "ignore", "inherit"],
    });
  run("npx prisma db execute --stdin", "DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
  run("npx prisma migrate deploy");

  const base = config.projects[0].use.baseURL;
  for (const path of [
    "/",
    "/login",
    "/register",
    "/upload",
    "/letters",
    "/account",
    "/admin",
    "/faq",
  ]) {
    await fetch(`${base}${path}`, { redirect: "manual" });
  }
}
