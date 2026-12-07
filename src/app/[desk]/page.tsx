import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { hasDeskSession, assertDeskSegment } from "@/lib/admin/auth";
import { loginAction } from "@/lib/admin/actions";

export const instant = false;

export default async function DeskLoginPage({
  params,
}: {
  params: Promise<{ desk: string }>;
}) {
  const { desk } = await params;
  const config = await assertDeskSegment(desk);
  if (await hasDeskSession(config)) redirect(`/${config.pathSegment}/home`);
  return <LoginForm action={loginAction} />;
}
