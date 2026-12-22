import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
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
    <GraphPage cmd="git log --oneline -- writing" title="Writing" note="Notes on what I build and what I learn.">
      <GraphSection id="posts" label="Posts">
        <div data-tile className="g-tile p-5 sm:p-8">
          <Suspense fallback={<PostsSkeleton rows={6} showControls />}>
            <BlogPosts />
          </Suspense>
        </div>
      </GraphSection>
    </GraphPage>
  );
}
