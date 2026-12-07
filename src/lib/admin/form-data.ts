export function textField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function lines(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function checkedField(formData: FormData, name: string): boolean {
  const value = formData.get(name);
  return value === "on" || value === "true" || value === "yes";
}

/** Read `prefix.0.field` inputs into ordered rows. Fully blank rows are dropped. */
export function indexedRows(formData: FormData, prefix: string): Record<string, string>[] {
  const rows = new Map<number, Record<string, string>>();
  const pattern = new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\.(\\d+)\\.([A-Za-z0-9]+)$`);
  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string") continue;
    const match = pattern.exec(key);
    if (!match) continue;
    const index = Number(match[1]);
    const field = match[2];
    if (!field) continue;
    const row = rows.get(index) ?? {};
    row[field] = value.trim();
    rows.set(index, row);
  }

  return [...rows.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([, row]) => row)
    .filter((row) => Object.values(row).some((value) => value.length > 0));
}
