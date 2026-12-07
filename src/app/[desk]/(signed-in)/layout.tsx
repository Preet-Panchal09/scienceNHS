import { logoutAction } from "@/lib/admin/actions";
import { assertDeskSegment, hasDeskSession } from "@/lib/admin/auth";
import { DeskNav } from "@/components/admin/desk-nav";
import { redirect } from "next/navigation";

export const instant = false;

export default async function SignedInLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ desk: string }>;
}) {
  const { desk } = await params;
  const config = await assertDeskSegment(desk);
  if (!(await hasDeskSession(config))) redirect(`/${config.pathSegment}`);

  return (
    <div className="min-h-full bg-paper text-foreground">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="eyebrow text-primary">Science NHS</p>
            <p className="font-serif text-xl leading-none text-ink">Content desk</p>
          </div>
          <form action={logoutAction}>
            <button className="action-secondary min-h-10 px-4" type="submit">
              Sign out
            </button>
          </form>
        </div>
        <DeskNav segment={config.pathSegment} />
      </header>
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-5xl px-6 py-8">
        {children}
      </main>
    </div>
  );
}
