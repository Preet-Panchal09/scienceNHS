import type { Metadata } from "next";
import { connection } from "next/server";
import { assertDeskSegment } from "@/lib/admin/auth";

export const instant = false;

export const metadata: Metadata = {
  title: { absolute: "Content desk" },
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default async function DeskLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ desk: string }>;
}) {
  await connection();
  const { desk } = await params;
  await assertDeskSegment(desk);
  return <div data-content-desk="">{children}</div>;
}
