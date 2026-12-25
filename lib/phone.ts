// Mobile numbers typed into the website chat, used by both the browser and the API route.
// Returns the number as +<country><number> (digits only), or null when it cannot be a phone number.
// UAE habits are accepted without a country code: 050 123 4567 and 50 123 4567 become +971501234567.
export function normalizePhone(raw: string): string | null {
  let value = raw.replace(/[\s\-().]/g, "");
  if (value.startsWith("00")) value = `+${value.slice(2)}`;
  if (/^05\d{8}$/.test(value)) value = `+971${value.slice(1)}`;
  else if (/^5\d{8}$/.test(value)) value = `+971${value}`;
  return /^\+[1-9]\d{7,14}$/.test(value) ? value : null;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
