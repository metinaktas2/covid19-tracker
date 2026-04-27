const NUMERIC_FIELDS = ["cases", "deaths", "tests", "population"];

export function formatDetailFieldDisplay(field, value) {
  if (!NUMERIC_FIELDS.includes(field)) return value;
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return value;
  return n.toLocaleString("tr-TR");
}
