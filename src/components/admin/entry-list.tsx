"use client";

import { useState } from "react";

export interface EntryField {
  name: string;
  label: string;
  multiline?: boolean;
}

export function EntryList({
  title,
  hint,
  prefix,
  addLabel,
  fields,
  initial,
}: {
  title: string;
  hint?: string;
  prefix: string;
  addLabel: string;
  fields: readonly EntryField[];
  initial: Record<string, string>[];
}) {
  const [rows, setRows] = useState(initial);
  const blank = Object.fromEntries(fields.map((field) => [field.name, ""]));

  function update(index: number, name: string, value: string) {
    setRows((current) =>
      current.map((row, rowIndex) => (rowIndex === index ? { ...row, [name]: value } : row))
    );
  }

  function move(index: number, direction: -1 | 1) {
    setRows((current) => {
      const next = index + direction;
      if (next < 0 || next >= current.length) return current;
      const copy = [...current];
      const [item] = copy.splice(index, 1);
      if (!item) return current;
      copy.splice(next, 0, item);
      return copy;
    });
  }

  return (
    <fieldset className="space-y-4 border border-border bg-paper px-4 py-4">
      <legend className="px-1 text-sm font-semibold text-ink">{title}</legend>
      {hint ? <p className="text-sm leading-relaxed text-muted-foreground">{hint}</p> : null}
      {rows.map((row, index) => (
        <div key={`${prefix}-${index}`} className="space-y-3 border border-border bg-surface p-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => (
              <label key={field.name} className="block text-sm font-semibold text-ink">
                {field.label}
                {field.multiline ? (
                  <textarea
                    name={`${prefix}.${index}.${field.name}`}
                    rows={3}
                    value={row[field.name] ?? ""}
                    onChange={(event) => update(index, field.name, event.target.value)}
                    className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal outline-none ring-primary/30 focus-visible:ring-2"
                  />
                ) : (
                  <input
                    name={`${prefix}.${index}.${field.name}`}
                    value={row[field.name] ?? ""}
                    onChange={(event) => update(index, field.name, event.target.value)}
                    className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal outline-none ring-primary/30 focus-visible:ring-2"
                  />
                )}
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="action-secondary min-h-9 px-3 text-xs" onClick={() => move(index, -1)}>
              Move up
            </button>
            <button type="button" className="action-secondary min-h-9 px-3 text-xs" onClick={() => move(index, 1)}>
              Move down
            </button>
            <button
              type="button"
              className="min-h-9 border border-destructive px-3 text-xs font-semibold text-destructive"
              onClick={() => setRows((current) => current.filter((_, rowIndex) => rowIndex !== index))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="action-secondary"
        onClick={() => setRows((current) => [...current, { ...blank }])}
      >
        {addLabel}
      </button>
    </fieldset>
  );
}
