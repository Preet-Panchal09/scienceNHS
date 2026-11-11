"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { LeadershipMember, MissionPillar, SiteStat, SupportArea } from "@/data/types";
import type { StoredClubInfo } from "@/lib/content-schema";
import { idleFormState, type AdminFormState } from "@/lib/admin/form-state";
import { EntryList } from "./entry-list";
import { Field } from "./fields";
import { FormAlerts, ImagePathNote } from "./messages";
import { SaveBar } from "./login-form";

type DeskAction = (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;

export function ClubForm({
  action,
  club,
  cancelHref,
}: {
  action: DeskAction;
  club?: StoredClubInfo;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <ImagePathNote />
      <p className="text-sm leading-relaxed text-muted-foreground">
        These facts appear across the public site. The document itself stays in place; edit the fields and save.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Club name" name="name" required defaultValue={club?.name ?? ""} />
        <Field label="Short name" name="shortName" required defaultValue={club?.shortName ?? ""} />
        <Field label="Chapter" name="chapter" required defaultValue={club?.chapter ?? ""} />
        <Field label="Founded" name="founded" required defaultValue={club?.founded ?? ""} />
        <Field label="Founder" name="founder" required defaultValue={club?.founder ?? ""} />
        <Field label="School" name="school" required defaultValue={club?.school ?? ""} />
        <Field label="City" name="city" required defaultValue={club?.city ?? ""} />
        <Field label="Meeting day" name="meetingDay" required defaultValue={club?.meetingDay ?? ""} />
        <Field label="Meeting time" name="meetingTime" required defaultValue={club?.meetingTime ?? ""} />
        <Field label="Room" name="room" required defaultValue={club?.room ?? ""} />
        <Field label="Sponsor line" name="sponsor" required defaultValue={club?.sponsor ?? ""} />
        <Field label="National body" name="nationalBody" required defaultValue={club?.nationalBody ?? ""} />
        <Field label="Email" name="email" type="email" required defaultValue={club?.email ?? ""} />
        <Field label="Instagram" name="instagram" required defaultValue={club?.instagram ?? ""} hint="A handle or a profile link." />
        <Field label="Logo path" name="logoPath" required defaultValue={club?.logoPath ?? ""} />
        <Field label="Leadership year" name="leadershipYear" required defaultValue={club?.leadershipYear ?? ""} />
        <Field label="Copyright year" name="copyrightYear" required defaultValue={club?.copyrightYear ?? ""} />
        <Field label="Main sponsor name" name="sponsorName" required defaultValue={club?.contact.sponsorName ?? ""} />
        <Field label="Main sponsor email" name="sponsorEmail" type="email" required defaultValue={club?.contact.sponsorEmail ?? ""} />
        <Field label="Main sponsor location" name="sponsorLocation" required defaultValue={club?.contact.sponsorLocation ?? ""} />
      </div>
      <EntryList
        title="Additional sponsors"
        hint="If this list is empty, the site uses the main sponsor above."
        prefix="sponsors"
        addLabel="Add sponsor"
        initial={(club?.sponsors ?? []).map((sponsor) => ({
          name: sponsor.name,
          email: sponsor.email,
          location: sponsor.location ?? "",
        }))}
        fields={[
          { name: "name", label: "Name" },
          { name: "email", label: "Email" },
          { name: "location", label: "Location" },
        ]}
      />
      <SaveBar pending={pending} label="Save club information" />
      <p className="text-sm"><Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back</Link></p>
    </form>
  );
}

export function StatsForm({
  action,
  stats = [],
  cancelHref,
}: {
  action: DeskAction;
  stats?: SiteStat[];
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <EntryList
        title="Statistics"
        hint="Remove a row and save to delete that statistic."
        prefix="stats"
        addLabel="Add statistic"
        initial={stats.map((stat) => ({ value: stat.value, label: stat.label }))}
        fields={[
          { name: "value", label: "Value" },
          { name: "label", label: "Label" },
        ]}
      />
      <SaveBar pending={pending} label="Save statistics" />
      <p className="text-sm"><Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back</Link></p>
    </form>
  );
}

export function LeadershipForm({
  action,
  members = [],
  cancelHref,
}: {
  action: DeskAction;
  members?: LeadershipMember[];
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <ImagePathNote />
      <EntryList
        title="Officers"
        hint="Remove a person and save to take them off the site. The officers list itself is not deleted."
        prefix="leadership"
        addLabel="Add officer"
        initial={members.map((member) => ({
          role: member.role,
          name: member.name,
          grade: member.grade,
          image: member.image,
        }))}
        fields={[
          { name: "role", label: "Role" },
          { name: "name", label: "Name" },
          { name: "grade", label: "Grade" },
          { name: "image", label: "Photo path" },
        ]}
      />
      <SaveBar pending={pending} label="Save officers" />
      <p className="text-sm"><Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back</Link></p>
    </form>
  );
}

export function MissionForm({
  action,
  pillars = [],
  cancelHref,
}: {
  action: DeskAction;
  pillars?: MissionPillar[];
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <EntryList
        title="Mission pillars"
        hint="Remove a row and save to delete that pillar."
        prefix="pillars"
        addLabel="Add pillar"
        initial={pillars.map((pillar) => ({
          icon: pillar.icon,
          title: pillar.title,
          description: pillar.description,
        }))}
        fields={[
          { name: "icon", label: "Icon" },
          { name: "title", label: "Title" },
          { name: "description", label: "Description", multiline: true },
        ]}
      />
      <SaveBar pending={pending} label="Save mission pillars" />
      <p className="text-sm"><Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back</Link></p>
    </form>
  );
}

export function SupportForm({
  action,
  areas = [],
  cancelHref,
}: {
  action: DeskAction;
  areas?: SupportArea[];
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <EntryList
        title="Support areas"
        hint="Remove a row and save to delete that area."
        prefix="support"
        addLabel="Add support area"
        initial={areas.map((area) => ({ title: area.title, description: area.description }))}
        fields={[
          { name: "title", label: "Title" },
          { name: "description", label: "Description", multiline: true },
        ]}
      />
      <SaveBar pending={pending} label="Save support areas" />
      <p className="text-sm"><Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back</Link></p>
    </form>
  );
}
