import { notFound } from "next/navigation";
import { deskBasePath, readDesk } from "@/components/admin/desk";
import { LoadError, Notice } from "@/components/admin/messages";
import {
  ClubForm,
  LeadershipForm,
  MissionForm,
  StatsForm,
  SupportForm,
} from "@/components/admin/site-forms";
import {
  saveClubInfoAction,
  saveLeadershipAction,
  saveMissionAction,
  saveStatsAction,
  saveSupportAction,
} from "@/lib/admin/actions";
import { isSiteDocumentKey } from "@/lib/admin/records";
import { SITE_DOCUMENT_LABELS } from "@/lib/admin/options";
import type {
  LeadershipMember,
  MissionPillar,
  SiteStat,
  SupportArea,
} from "@/data/types";
import type { StoredClubInfo } from "@/lib/content-schema";

export const instant = false;

export default async function SiteDocumentPage({
  params,
  searchParams,
}: {
  params: Promise<{ key: string }>;
  searchParams: Promise<{ notice?: string }>;
}) {
  const { key } = await params;
  if (!isSiteDocumentKey(key)) notFound();
  const { notice } = await searchParams;
  const base = deskBasePath();
  const loaded = await readDesk((store) => store.getSiteDocument(key));
  if (!loaded.ok) return <LoadError message={loaded.message} />;
  const document = loaded.value;
  const cancelHref = `${base}/site`;

  return (
    <section>
      <h1 className="display mb-6 text-3xl text-ink">{SITE_DOCUMENT_LABELS[key]}</h1>
      <Notice code={notice} />
      {document && !document.ok ? (
        <p role="alert" className="max-w-2xl text-sm leading-relaxed text-destructive">
          This document is saved in a shape the site cannot read, so it is not shown as a form.
          Replacing it from a blank form could erase the current text. Ask a maintainer to repair it before editing here.
          {" "}{document.message}
        </p>
      ) : null}
      {document === null || document.ok ? (
        <DocumentForm
          documentKey={key}
          value={document?.ok ? document.value : undefined}
          cancelHref={cancelHref}
          missing={document === null}
        />
      ) : null}
    </section>
  );
}

function DocumentForm({
  documentKey,
  value,
  cancelHref,
  missing,
}: {
  documentKey: string;
  value: unknown;
  cancelHref: string;
  missing: boolean;
}) {
  return (
    <>
      {missing ? (
        <p className="mb-4 text-sm text-muted-foreground">
          This document is missing. Fill in the form to create it.
        </p>
      ) : null}
      {documentKey === "club_info" ? (
        <ClubForm action={saveClubInfoAction} club={value as StoredClubInfo | undefined} cancelHref={cancelHref} />
      ) : null}
      {documentKey === "stats" ? (
        <StatsForm action={saveStatsAction} stats={value as SiteStat[] | undefined} cancelHref={cancelHref} />
      ) : null}
      {documentKey === "leadership" ? (
        <LeadershipForm action={saveLeadershipAction} members={value as LeadershipMember[] | undefined} cancelHref={cancelHref} />
      ) : null}
      {documentKey === "mission_pillars" ? (
        <MissionForm action={saveMissionAction} pillars={value as MissionPillar[] | undefined} cancelHref={cancelHref} />
      ) : null}
      {documentKey === "future_support_areas" ? (
        <SupportForm action={saveSupportAction} areas={value as SupportArea[] | undefined} cancelHref={cancelHref} />
      ) : null}
    </>
  );
}
