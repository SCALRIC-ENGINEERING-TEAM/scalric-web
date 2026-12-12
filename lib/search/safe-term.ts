const MAX_LENGTH = 40;
const MAX_WORDS = 4;

/** Email or handle, link, or any run of digits such as a phone, card, date or record number. */
const IDENTIFIER = /@|https?:|www\.|\.[a-z]{2,}\b|\d[\d\s().+-]{2,}/i;
/** Words that suggest someone is describing themselves. */
const PERSONAL = /\b(i|im|my|me|mine|our|he|she|his|her|mr|mrs|ms|dr|name|dob)\b/i;

/**
 * The search words if they are safe to record, otherwise null. Anything doubtful is dropped whole,
 * never partly masked.
 */
export function safeSearchTerm(value: string): string | null {
  const term = value.trim().replace(/\s+/g, ' ').toLowerCase();
  if (term.length < 3 || term.length > MAX_LENGTH) return null;
  if (IDENTIFIER.test(term) || PERSONAL.test(term)) return null;
  if (term.split(' ').length > MAX_WORDS) return null;
  return /^[\p{L}\p{N} &'-]+$/u.test(term) ? term : null;
}
