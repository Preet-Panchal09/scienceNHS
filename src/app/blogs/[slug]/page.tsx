import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetail } from "@/components/blog-detail";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import {
  loadBlog,
  loadClubInfo,
  loadPublishedBlogs,
} from "@/lib/content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await loadPublishedBlogs()).map((post) => ({ slug: post.slug }));
}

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
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const [clubInfo, post, publishedBlogs] = await Promise.all([
    loadClubInfo(),
    loadBlog(slug),
    loadPublishedBlogs(),
  ]);
  if (!post) notFound();

  return (
    <>
      <Nav clubInfo={clubInfo} />
      <BlogDetail post={post} posts={publishedBlogs} />
      <Footer />
    </>
  );
}
