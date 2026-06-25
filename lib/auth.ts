import "server-only";
import { createHash } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "mb_admin_session";

/** Owner password. Falls back to "admin" in dev — set ADMIN_PASSWORD in prod. */
function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || "admin";
}

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || "moonbow-dev-secret";
}

/** The opaque session token stored in the cookie for a valid login. */
export function expectedToken(): string {
  return createHash("sha256")
    .update(`${adminPassword()}:${secret()}`)
    .digest("hex");
}

export function checkPassword(password: string): boolean {
  return password === adminPassword();
}

/** Verify the current request carries a valid admin session cookie. */
export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  return Boolean(token) && token === expectedToken();
}
