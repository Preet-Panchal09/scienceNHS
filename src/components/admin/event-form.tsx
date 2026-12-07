"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { Event } from "@/data/types";
import { idleFormState, type AdminFormState } from "@/lib/admin/form-state";
import { EVENT_CATEGORIES, PUBLICATION_STATUSES } from "@/lib/admin/options";
import { EntryList } from "./entry-list";
import { CheckField, Choice, Field, joinLines } from "./fields";
import { FormAlerts, ImagePathNote } from "./messages";
import { SaveBar } from "./login-form";

type DeskAction = (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;

function options(values: readonly string[]) {
  return values.map((value) => ({ value, label: value }));
}

export function EventForm({
  action,
  event,
  eventDate = "",
  galleryCollection = "",
  cancelHref,
}: {
  action: DeskAction;
  event?: Event;
  eventDate?: string;
  galleryCollection?: string;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  const advanced = Boolean(
    event?.activities?.length ||
      event?.goals?.length ||
      event?.impact?.length ||
      event?.statistics?.length ||
      event?.timeline?.length ||
      event?.quotes?.length ||
      event?.participants?.length ||
      event?.organizers?.length ||
      event?.highlights?.length ||
      event?.skills?.length ||
      event?.learningObjectives?.length ||
      event?.lessonsLearned?.length ||
      event?.relatedEventIds?.length ||
      event?.galleryCaption ||
      event?.ctaText ||
      event?.statusBadge ||
      event?.capacity ||
      event?.schoolYear ||
      event?.descriptions.summary ||
      event?.descriptions.purpose ||
      event?.descriptions.details
  );

  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <ImagePathNote />
      <div className="grid gap-4 sm:grid-cols-2">
        {event ? (
          <p className="text-sm text-ink sm:col-span-2">
            <span className="font-semibold">Web address: </span>
            <span className="font-mono text-xs">{event.id}</span>
          </p>
        ) : (
          <Field
            label="Web address"
            name="id"
            required
            hint="Lowercase words separated by hyphens, such as science-night-26-27. This becomes the public link and cannot be changed later."
          />
        )}
        <Choice
          label="Status"
          name="status"
          value={event?.status ?? "draft"}
          options={options(PUBLICATION_STATUSES)}
          hint="Draft stays off the public site."
        />
        <Choice
          label="Category"
          name="category"
          value={event?.category ?? "Outreach"}
          options={options(EVENT_CATEGORIES)}
          required
        />
        <Field label="Date" name="eventDate" type="date" defaultValue={eventDate} hint="Required before publishing." />
        <Field label="Title" name="title" required defaultValue={event?.title ?? ""} />
        <Field label="Time" name="timeDisplay" required defaultValue={event?.time.display ?? ""} hint="Shown on the site, such as 6:00–8:00 PM." />
        <Field label="Start" name="timeStart" defaultValue={event?.time.start ?? ""} />
        <Field label="End" name="timeEnd" defaultValue={event?.time.end ?? ""} />
        <Field label="Duration" name="timeDuration" defaultValue={event?.time.duration ?? ""} />
        <Field label="Location" name="locationName" required defaultValue={event?.location.name ?? ""} />
        <Field label="Address" name="locationAddress" defaultValue={event?.location.address ?? ""} />
        <div className="sm:col-span-2">
          <Field label="Short description" name="descriptionShort" required multiline rows={3} defaultValue={event?.descriptions.short ?? ""} />
        </div>
        <div className="sm:col-span-2">
          <Field label="Main image path" name="primaryImage" required defaultValue={event?.primaryImage ?? ""} />
        </div>
        <Field label="Gallery name" name="galleryCollection" defaultValue={galleryCollection} hint="Leave blank, or use event:your-event-id to attach photos." />
        <div className="flex items-end">
          <CheckField label="Feature this event" name="featured" defaultChecked={event?.featured ?? false} />
        </div>
      </div>

      <details className="border border-border bg-surface px-4 py-4" {...(advanced ? { open: true } : {})}>
        <summary className="cursor-pointer text-sm font-semibold text-ink">More details</summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="School year" name="schoolYear" defaultValue={event?.schoolYear ?? ""} hint="Optional, such as 2026-27." />
          <Field label="Capacity" name="capacity" type="number" defaultValue={event?.capacity?.toString() ?? ""} />
          <div className="sm:col-span-2">
            <Field label="Summary" name="descriptionSummary" multiline rows={3} defaultValue={event?.descriptions.summary ?? ""} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Purpose" name="descriptionPurpose" multiline rows={3} defaultValue={event?.descriptions.purpose ?? ""} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Details" name="descriptionDetails" multiline rows={4} defaultValue={event?.descriptions.details ?? ""} />
          </div>
          <Field label="Gallery caption" name="galleryCaption" defaultValue={event?.galleryCaption ?? ""} />
          <Field label="Closing note" name="ctaText" defaultValue={event?.ctaText ?? ""} />
          <Field label="Badge label" name="statusBadgeLabel" defaultValue={event?.statusBadge?.label ?? ""} />
          <Field label="Badge color" name="statusBadgeColor" defaultValue={event?.statusBadge?.color ?? ""} />
          <Field label="Badge dot color" name="statusBadgeDotColor" defaultValue={event?.statusBadge?.dotColor ?? ""} />
          <div className="sm:col-span-2">
            <Field label="Participants" name="participants" multiline hint="One per line." defaultValue={joinLines(event?.participants)} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Organizers" name="organizers" multiline hint="One per line." defaultValue={joinLines(event?.organizers)} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Highlights" name="highlights" multiline hint="One per line." defaultValue={joinLines(event?.highlights)} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Skills" name="skills" multiline hint="One per line." defaultValue={joinLines(event?.skills)} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Learning objectives" name="learningObjectives" multiline hint="One per line." defaultValue={joinLines(event?.learningObjectives)} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Lessons learned" name="lessonsLearned" multiline hint="One per line." defaultValue={joinLines(event?.lessonsLearned)} />
          </div>
          <div className="sm:col-span-2">
            <Field label="Related event addresses" name="relatedEventIds" multiline hint="One web address per line." defaultValue={joinLines(event?.relatedEventIds)} />
          </div>
        </div>
        <div className="mt-4 space-y-4">
          <EntryList
            title="Activities"
            prefix="activities"
            addLabel="Add activity"
            initial={(event?.activities ?? []).map((item) => ({
              icon: item.icon,
              name: item.name,
              concept: item.concept ?? "",
              grades: item.grades,
              description: item.description,
              color: item.color ?? "",
              lightColor: item.lightColor ?? "",
              textColor: item.textColor ?? "",
            }))}
            fields={[
              { name: "icon", label: "Icon" },
              { name: "name", label: "Name" },
              { name: "grades", label: "Grades" },
              { name: "concept", label: "Concept" },
              { name: "description", label: "Description", multiline: true },
              { name: "color", label: "Color" },
              { name: "lightColor", label: "Light color" },
              { name: "textColor", label: "Text color" },
            ]}
          />
          <EntryList
            title="Goals"
            prefix="goals"
            addLabel="Add goal"
            initial={(event?.goals ?? []).map((item) => ({ icon: item.icon, title: item.title, desc: item.desc }))}
            fields={[
              { name: "icon", label: "Icon" },
              { name: "title", label: "Title" },
              { name: "desc", label: "Description", multiline: true },
            ]}
          />
          <EntryList
            title="Impact"
            prefix="impact"
            addLabel="Add impact"
            initial={(event?.impact ?? []).map((item) => ({ value: item.value, label: item.label, sub: item.sub ?? "" }))}
            fields={[
              { name: "value", label: "Value" },
              { name: "label", label: "Label" },
              { name: "sub", label: "Note" },
            ]}
          />
          <EntryList
            title="Statistics"
            prefix="statistics"
            addLabel="Add statistic"
            initial={(event?.statistics ?? []).map((item) => ({ value: item.value, label: item.label, sub: item.sub ?? "" }))}
            fields={[
              { name: "value", label: "Value" },
              { name: "label", label: "Label" },
              { name: "sub", label: "Note" },
            ]}
          />
          <EntryList
            title="Timeline"
            prefix="timeline"
            addLabel="Add timeline item"
            initial={(event?.timeline ?? []).map((item) => ({
              time: item.time ?? "",
              label: item.label,
              description: item.description ?? "",
            }))}
            fields={[
              { name: "time", label: "Time" },
              { name: "label", label: "Label" },
              { name: "description", label: "Description", multiline: true },
            ]}
          />
          <EntryList
            title="Quotes"
            prefix="quotes"
            addLabel="Add quote"
            initial={(event?.quotes ?? []).map((item) => ({ quote: item.quote, attribution: item.attribution ?? "" }))}
            fields={[
              { name: "quote", label: "Quote", multiline: true },
              { name: "attribution", label: "Attribution" },
            ]}
          />
        </div>
      </details>
      <SaveBar pending={pending} label={event ? "Save changes" : "Create event"} />
      <p className="text-sm">
        <Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">
          Back to events
        </Link>
      </p>
    </form>
  );
}
