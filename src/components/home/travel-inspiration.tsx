import * as React from "react";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { BlogCard } from "@/components/cards/blog-card";
import { getLatestBlogPosts } from "@/lib/data";

export function TravelInspiration() {
  const posts = getLatestBlogPosts(3);
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="From the blog"
          title="Travel Inspiration"
          description="Stories, guides and tips to help you make the most of your Danish adventure."
          action={{ label: "Read the blog", href: "/blog" }}
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
