"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { GalleryItem, JournalEntry, Showcase } from "@/data/types";
import { idleFormState, type AdminFormState } from "@/lib/admin/form-state";
import { GALLERY_ASPECTS, JOURNAL_CATEGORIES, PUBLICATION_STATUSES, SHOWCASE_GROUPS } from "@/lib/admin/options";
import { Choice, Field } from "./fields";
import { FormAlerts, ImagePathNote } from "./messages";
import { SaveBar } from "./login-form";

type DeskAction = (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;

function options(values: readonly string[]) {
  return values.map((value) => ({ value, label: value }));
}

export function JournalForm({
  action,
  entry,
  cancelHref,
}: {
  action: DeskAction;
  entry?: JournalEntry;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <ImagePathNote kind="journal" />
      <div className="grid gap-4 sm:grid-cols-2">
        {entry ? (
          <p className="text-sm text-ink sm:col-span-2">
            <span className="font-semibold">Web address: </span>
            <span className="font-mono text-xs">{entry.slug}</span>
          </p>
        ) : (
          <Field label="Web address" name="slug" required hint="Lowercase words separated by hyphens." />
        )}
        <Choice label="Status" name="status" value={entry?.status ?? "draft"} options={options(PUBLICATION_STATUSES)} hint="Draft stays off the public site." />
        <Choice label="Category" name="category" value={entry?.category ?? JOURNAL_CATEGORIES[0]} options={options(JOURNAL_CATEGORIES)} required />
        <Field label="Date" name="publishedAt" type="date" required defaultValue={entry?.publishedAt ?? ""} />
        <div className="sm:col-span-2">
          <Field label="Title" name="title" required defaultValue={entry?.title ?? ""} hint="The folder name must match this title exactly. Do not end it with a period or space." />
        </div>
        <Field label="Cover image path" name="coverImageHref" required defaultValue={entry?.coverImageHref ?? ""} />
        <Field label="PDF path" name="pdfHref" required defaultValue={entry?.pdfHref ?? ""} />
        <div className="sm:col-span-2">
          <Field label="Short summary" name="shortSummary" required multiline rows={3} defaultValue={entry?.shortSummary ?? ""} hint="One or two sentences. Needed before publishing." />
        </div>
        <div className="sm:col-span-2">
          <Field label="Long summary" name="longSummary" required multiline rows={6} defaultValue={entry?.longSummary ?? ""} hint="Four or five sentences. Needed before publishing." />
        </div>
      </div>
      <SaveBar pending={pending} label={entry ? "Save changes" : "Create journal entry"} />
      <p className="text-sm">
        <Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back to journal</Link>
      </p>
    </form>
  );
}

export function ShowcaseForm({
  action,
  showcase,
  sortOrder = 0,
  cancelHref,
}: {
  action: DeskAction;
  showcase?: Showcase;
  sortOrder?: number;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <ImagePathNote />
      <div className="grid gap-4 sm:grid-cols-2">
        {showcase ? (
          <p className="text-sm text-ink sm:col-span-2">
            <span className="font-semibold">Web address: </span>
            <span className="font-mono text-xs">{showcase.id}</span>
          </p>
        ) : (
          <Field label="Web address" name="id" required hint="Lowercase words separated by hyphens." />
        )}
        <Choice label="Status" name="status" value={showcase?.status ?? "draft"} options={options(PUBLICATION_STATUSES)} hint="Draft stays off the public site." />
        <Choice label="Group" name="group" value={showcase?.group ?? "Student"} options={options(SHOWCASE_GROUPS)} required />
        <Field label="Date" name="publishedAt" type="date" required defaultValue={showcase?.publishedAt ?? ""} />
        <Field label="Sort order" name="sortOrder" type="number" required defaultValue={String(sortOrder)} hint="Lower numbers appear first on the website." />
        <Field label="Name" name="name" required defaultValue={showcase?.name ?? ""} />
        <Field label="Class year" name="classYear" required defaultValue={showcase?.classYear ?? ""} />
        <Field label="Focus" name="focus" required defaultValue={showcase?.focus ?? ""} />
        <Field label="Current path" name="currentPath" required defaultValue={showcase?.currentPath ?? ""} hint="What they are doing now." />
        <div className="sm:col-span-2">
          <Field label="Quote" name="quote" required multiline rows={3} defaultValue={showcase?.quote ?? ""} />
        </div>
        <div className="sm:col-span-2">
          <Field label="Contribution" name="contribution" required multiline rows={4} defaultValue={showcase?.contribution ?? ""} />
        </div>
        <Field label="Photo path" name="photo" required defaultValue={showcase?.photo ?? ""} hint="Use a real photo before publishing. Placeholder portraits stay hidden." />
        <Field label="Photo position" name="photoPosition" defaultValue={showcase?.photoPosition ?? ""} hint="Optional, such as center or top." />
      </div>
      <SaveBar pending={pending} label={showcase ? "Save changes" : "Create spotlight"} />
      <p className="text-sm">
        <Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back to spotlights</Link>
      </p>
    </form>
  );
}

export function GalleryForm({
  action,
  item,
  collectionKey = "",
  sortOrder,
  cancelHref,
}: {
  action: DeskAction;
  item?: GalleryItem;
  collectionKey?: string;
  sortOrder?: number;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <ImagePathNote />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Gallery name"
          name="collectionKey"
          required
          defaultValue={collectionKey}
          hint="Use home, about, or event:your-event-id."
        />
        <Field label="Sort order" name="sortOrder" type="number" required defaultValue={sortOrder === undefined ? "" : String(sortOrder)} hint="Lower numbers appear first. Each photo in a gallery needs its own number." />
        <Field label="Image path" name="image" required defaultValue={item?.image ?? ""} />
        <Field label="Description" name="alt" defaultValue={item?.alt ?? ""} hint="What is visibly in the photo." />
        <Field label="Label" name="label" required defaultValue={item?.label ?? ""} />
        <Field label="Sublabel" name="sublabel" required defaultValue={item?.sublabel ?? ""} />
        <Choice
          label="Shape"
          name="aspect"
          value={item?.aspect ?? "aspect-video"}
          options={GALLERY_ASPECTS.map(([value, label]) => ({ value, label }))}
          required
        />
        <Field label="Caption" name="caption" defaultValue={item?.caption ?? ""} />
        <Field label="Width" name="width" type="number" defaultValue={item?.width?.toString() ?? ""} />
        <Field label="Height" name="height" type="number" defaultValue={item?.height?.toString() ?? ""} />
        <Field label="Shade" name="shade" defaultValue={item?.shade ?? ""} hint="Optional color treatment." />
      </div>
      <SaveBar pending={pending} label={item ? "Save changes" : "Add photo"} />
      <p className="text-sm">
        <Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back to photos</Link>
      </p>
    </form>
  );
}
