import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { loadClubInfo, loadPublishedBlogs } from "@/lib/content";
import BlogsClient from "./blogs-client";

export const metadata: Metadata = {
  title: "Monthly Blog",
  description:
    "Monthly stories, chapter updates, and reflections from Center Grove Science NHS.",
};

export default async function BlogsPage() {
  const [clubInfo, publishedBlogs] = await Promise.all([
    loadClubInfo(),
    loadPublishedBlogs(),
  ]);

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <BlogsClient posts={publishedBlogs} />
      <Footer />
    </>
  );
}
