// What went wrong, in the brewery's terms. Only a wrong handle or a personal account is theirs to fix.
export function failureMessage(reason: string | null, handle: string, found = false) {
  if (reason === 'not_business' && !found) {
    return `We couldn't read @${handle}. Instagram only shares Business and Creator accounts with us. Check the spelling, and if it's a personal account, switch it in Instagram under Settings, then Account type and tools. Then try again.`;
  }
  if (reason === 'no_posts') return `@${handle} doesn't have any posts yet, so there's nothing to check. Post a few times and try again.`;
  if (reason === 'busy') return `Instagram is busy right now and didn't answer for @${handle}. Nothing's wrong with your account. We've been notified and will email your report once it's built.`;
  return `Something went wrong on our side while building the report for @${handle}. Nothing's wrong with your account. We've been notified and will email your report once it's fixed.`;
}
