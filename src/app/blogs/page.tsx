import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { blogs } from "@/data/blogs";
import { getPublishedBlogs } from "@/lib/blogs";
import BlogsClient from "./blogs-client";

export const metadata: Metadata = {
  title: "Monthly Blog",
  description:
    "Monthly stories, chapter updates, and reflections from Center Grove Science NHS.",
};

export default function BlogsPage() {
  const publishedBlogs = getPublishedBlogs(blogs);

  return (
    <>
      <Nav />
      <BlogsClient posts={publishedBlogs} />
      <Footer />
    </>
  );
}
