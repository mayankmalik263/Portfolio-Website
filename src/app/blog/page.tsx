import PageTitle from "@/components/arena/PageTitle";
import PostsSkeleton from "@/components/PostsSkeleton";
import dynamic from "next/dynamic";
const PostsWithSearch = dynamic(() => import("@/components/PostsWithSearch"), {
  ssr: false,
  loading: () => <PostsSkeleton rows={6} showControls />,
});
import { getPosts } from "@/lib/posts";
import type { Metadata } from "next";
import { Suspense } from "react";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles and notes by Mayank Malik on AI, machine learning, LLMs, web development, and building in tech communities.",
  keywords: [
    "Mayank Malik blog",
    "AI blog",
    "machine learning articles",
    "developer blog",
  ],
  alternates: { canonical: "/blog" },
};

async function BlogPosts() {
  const posts = await getPosts();
  return <PostsWithSearch posts={posts} />;
}

export default function BlogPage() {
  return (
    <article className="shell-narrow flex flex-col gap-12 pb-24 pt-14">
      <PageTitle narrow title="Writing" note="Notes on what I build and what I learn." />

      <Suspense fallback={<PostsSkeleton rows={6} showControls />}>
        <BlogPosts />
      </Suspense>
    </article>
  );
}
