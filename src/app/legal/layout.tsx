import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { loadClubInfo } from "@/lib/content";

export default async function LegalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const clubInfo = await loadClubInfo();
  return (
    <>
      <Nav clubInfo={clubInfo} />
      {children}
      <Footer />
    </>
  );
}
