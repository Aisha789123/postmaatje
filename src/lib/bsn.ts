// A BSN (burgerservicenummer) is 9 digits that pass the "11-proef". It is often printed
// as 123456782, 1234.56.782 or 123 456 782. Numbers that are part of a longer number
// (payment references, IBANs, phone numbers) are left alone.
const candidate =
  /(?<![\d.-])(?:\d{9}|\d{4}[ .]\d{2}[ .]\d{3}|\d{3}[ .-]\d{3}[ .-]\d{3})(?!\d|[ .,-]\d)/g;

export const bsnPlaceholder = "[BSN]";

export function isBsn(digits: string): boolean {
  if (!/^\d{9}$/.test(digits) || /^0+$/.test(digits)) return false;
  const sum = [...digits].reduce(
    (total, digit, index) => total + Number(digit) * (index === 8 ? -1 : 9 - index),
    0,
  );
  return sum % 11 === 0;
}

export function redactBsn(text: string): string {
  return text.replace(candidate, (match) =>
    isBsn(match.replace(/\D/g, "")) ? bsnPlaceholder : match,
  );
}

// Applies redactBsn to every string inside an object, for example an explanation from the AI.
export function redactBsnDeep<T>(value: T): T {
  if (typeof value === "string") return redactBsn(value) as T;
  if (Array.isArray(value)) return value.map(redactBsnDeep) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, redactBsnDeep(child)]),
    ) as T;
  }
  return value;
}
