import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
import StudioEditor from "@/components/StudioEditor";
import { getPostBySlug, getPosts } from "@/lib/posts";
import { isStudioKey } from "@/lib/studio";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default async function StudioPage({
  params,
}: {
  params: { key: string };
}) {
  // Wrong or missing key looks exactly like a page that doesn't exist.
  if (!isStudioKey(params.key)) notFound();

  const summaries = await getPosts();
  const posts = (
    await Promise.all(summaries.map((p) => getPostBySlug(p.slug)))
  ).filter((p): p is NonNullable<typeof p> => p !== null);

  return (
    <GraphPage cmd="git commit -- content/blog" title="Studio" note="Write, edit or delete posts. Saving commits to GitHub; the post goes live after the next deploy, usually within a couple of minutes.">
      <GraphSection id="editor" label="Editor">
        <div data-tile className="g-tile p-5 sm:p-8">
          <StudioEditor studioKey={params.key} posts={posts} />
        </div>
      </GraphSection>
    </GraphPage>
  );
}
