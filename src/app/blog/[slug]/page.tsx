import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DetailPlaceholder } from "@/components/common/detail-placeholder";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/data";

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPostBySlug(params.slug);
  return { title: post ? post.title : "Blog" };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <DetailPlaceholder
      image={post.coverImage}
      eyebrow={post.tag ?? "Travel Blog"}
      title={post.title}
      description={post.excerpt}
      chips={[
        `By ${post.author}`,
        post.readMinutes ? `${post.readMinutes} min read` : "Article",
      ]}
      phase="a later phase"
      backHref="/blog"
      backLabel="Back to blog"
    />
  );
}
