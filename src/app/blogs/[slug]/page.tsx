import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetail } from "@/components/blog-detail";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { blogs } from "@/data/blogs";
import { getPublishedBlogs } from "@/lib/blogs";

const publishedBlogs = getPublishedBlogs(blogs);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return publishedBlogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = publishedBlogs.find((item) => item.slug === slug);

  if (!post) return { title: "Blog Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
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
  const post = publishedBlogs.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Nav />
      <BlogDetail post={post} posts={publishedBlogs} />
      <Footer />
    </>
  );
}
