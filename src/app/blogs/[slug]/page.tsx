import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BlogDetail } from "@/components/blog-detail";
import { Footer } from "@/components/footer";
import { JsonLdScript } from "@/components/json-ld";
import { Nav } from "@/components/nav";
import {
  loadBlog,
  loadClubInfo,
  loadPublishedBlogs,
} from "@/lib/content";
import { buildBlogPostingJsonLd } from "@/lib/structured-data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadBlog(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  await connection();

  const { slug } = await params;
  const [clubInfo, post, publishedBlogs] = await Promise.all([
    loadClubInfo(),
    loadBlog(slug),
    loadPublishedBlogs(),
  ]);
  if (!post) notFound();

  return (
    <>
      <JsonLdScript data={buildBlogPostingJsonLd(post)} />
      <Nav clubInfo={clubInfo} />
      <BlogDetail post={post} posts={publishedBlogs} />
      <Footer />
    </>
  );
}
