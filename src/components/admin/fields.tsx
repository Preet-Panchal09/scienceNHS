const controlClass =
  "mt-1.5 w-full border border-border bg-surface px-3 py-2 text-sm text-ink outline-none ring-primary/30 focus-visible:ring-2";

export function Field({
  label,
  name,
  defaultValue = "",
  required = false,
  hint,
  type = "text",
  multiline = false,
  rows = 4,
  readOnly = false,
  autoComplete = "off",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  hint?: string;
  type?: string;
  multiline?: boolean;
  rows?: number;
  readOnly?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm font-semibold text-ink" htmlFor={name}>
      {label}
      {multiline ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          required={required}
          readOnly={readOnly}
          defaultValue={defaultValue}
          autoComplete={autoComplete}
          className={controlClass}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          readOnly={readOnly}
          defaultValue={defaultValue}
          autoComplete={autoComplete}
          className={controlClass}
        />
      )}
      {hint ? <span className="mt-1 block font-normal leading-relaxed text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

export function Choice({
  label,
  name,
  value,
  options,
  required = false,
  hint,
}: {
  label: string;
  name: string;
  value?: string;
  options: readonly { value: string; label: string }[];
  required?: boolean;
  hint?: string;
}) {
  const known = options.some((option) => option.value === value);
  const items = known || !value ? options : [{ value, label: value }, ...options];
  return (
    <label className="block text-sm font-semibold text-ink" htmlFor={name}>
      {label}
      <select
        id={name}
        name={name}
        required={required}
        defaultValue={value ?? items[0]?.value}
        className={controlClass}
      >
        {items.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? <span className="mt-1 block font-normal leading-relaxed text-muted-foreground">{hint}</span> : null}
    </label>
  );
}

export function CheckField({
  label,
  name,
  defaultChecked = false,
  hint,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
  hint?: string;
}) {
  return (
    <label className="flex items-start gap-3 text-sm font-semibold text-ink" htmlFor={name}>
      <input
        id={name}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="mt-0.5 h-4 w-4 accent-[var(--primary)]"
      />
      <span>
        {label}
        {hint ? <span className="mt-1 block font-normal leading-relaxed text-muted-foreground">{hint}</span> : null}
      </span>
    </label>
  );
}

export function joinLines(values: readonly string[] | undefined): string {
  return values?.join("\n") ?? "";
}
