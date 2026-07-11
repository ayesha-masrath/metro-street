export function getDetectedTable(search: string): string {
  const params = new URLSearchParams(search);
  const table = params.get("table")?.trim();

  if (!table) {
    return "Unknown";
  }

  const tableNumber = Number(table);
  if (!Number.isInteger(tableNumber) || tableNumber < 1 || tableNumber > 5) {
    return "Unknown";
  }

  return String(tableNumber);
}
