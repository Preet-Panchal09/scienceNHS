import type { AdminFormState } from "@/lib/admin/form-state";

const NOTICES: Record<string, string> = {
  created: "Saved.",
  updated: "Changes saved.",
  deleted: "Deleted.",
};

export function Notice({ code }: { code?: string }) {
  const message = code ? NOTICES[code] : undefined;
  if (!message) return null;
  return (
    <p
      role="status"
      className="mb-6 border border-primary/30 bg-green-pale px-4 py-3 text-sm text-ink"
    >
      {message}
    </p>
  );
}

export function FormAlerts({ state }: { state: AdminFormState }) {
  if (state.status !== "error") return null;
  return (
    <div
      role="alert"
      className="mb-6 border border-destructive/40 bg-[oklch(0.97_0.02_25)] px-4 py-3 text-sm text-ink"
    >
      <p className="font-semibold">{state.message ?? "Something went wrong."}</p>
      {state.issues?.length ? (
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {state.issues.map((issue, index) => (
            <li key={`${issue}-${index}`}>{issue}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function ImagePathNote({ kind = "photo" }: { kind?: "photo" | "journal" }) {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      {kind === "journal" ? (
        <>
          Journal files stay in the website project, in a folder named with the exact title.
          The cover path looks like <span className="font-mono text-xs">/journals/Soil%20Drainage%20Comparison/main.jpg</span> and
          the PDF path ends in <span className="font-mono text-xs">/info.pdf</span>.
        </>
      ) : (
        <>
          Photos stay in the website files, for example{" "}
          <span className="font-mono text-xs">/photos/events/science-night/main.jpg</span>.
          Add the file to the site first, then paste its path here. This site does not store
          images in Supabase Storage.
        </>
      )}
    </p>
  );
}

export function LoadError({ message }: { message: string }) {
  return (
    <p role="alert" className="border border-destructive/40 bg-[oklch(0.97_0.02_25)] px-4 py-3 text-sm text-ink">
      {message}
    </p>
  );
}
