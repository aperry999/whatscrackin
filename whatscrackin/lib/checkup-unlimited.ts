import { db, ready } from '@/lib/db';
import { cleanEmail } from '@/lib/email';

// Emails that can run as many checkups as they like (demos, testing): every admin in /admin, plus anyone
// listed in CHECKUP_UNLIMITED_EMAILS (comma-separated). Their reports don't use up the brewery's own free
// report, so a brewery that later signs up itself still gets a fresh one.
export function extraUnlimitedEmails(): string[] {
  return (process.env.CHECKUP_UNLIMITED_EMAILS || '')
    .split(/[,\s]+/)
    .map((e) => cleanEmail(e))
    .filter((e): e is string => !!e);
}

export async function isUnlimitedEmail(email: string): Promise<boolean> {
  if (extraUnlimitedEmails().includes(email)) return true;
  await ready();
  const [row] = await db()<{ email: string }[]>`select email from admins where email = ${email}`;
  return !!row;
}
