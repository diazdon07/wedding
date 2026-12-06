/** A short place name for labels, taken from the address when it names a city. */
export function cityFromAddress(address: string): string {
  const parts = address.split(',').map((part) => part.trim()).filter(Boolean);
  const city = parts.find((part) => /city/i.test(part));
  if (city) return city;
  return parts[Math.max(0, parts.length - 2)] || parts[0] || '';
}
