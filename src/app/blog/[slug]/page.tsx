import BlogImage from "@/components/BlogImage";
import GraphPage from "@/components/graph/GraphPage";
import GraphSection from "@/components/graph/GraphSection";
import MDXContent from "@/components/MDXContent";
import dynamic from "next/dynamic";
import Link from "next/link";
const ViewCounter = dynamic(() => import("@/components/ViewCounter"), {
  ssr: false,
});
import { getPostBySlug, getPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";

export const revalidate = 600;

export async function generateStaticParams() {
  const posts = await getPosts();
  const slugs = posts.map((post) => ({ slug: post.slug }));

  return slugs;
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      images: post.image ? [{ url: post.image }] : [],
    },
  };
}

export default async function Post({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const {
    title,
    image,
    publishedAt,
    updatedAt,
    tags,
    summary,
    readingTime,
    draft,
    coAuthors,
    views,
  } = post;

  const initialViewCount = typeof views === "number" ? views : 0;

  const shouldShowUpdated =
    updatedAt &&
    updatedAt !== publishedAt &&
    new Date(updatedAt).getTime() >
      new Date(publishedAt || updatedAt).getTime();

  return (
    <GraphPage
      cmd={`git show ${slug}`}
      title={title}
      note={summary}
      aside={
        <div className="flex h-full flex-col gap-1.5 p-6 text-[15px] text-[var(--g-ink-2)] sm:p-8">
          {draft && <span className="text-[var(--g-work)]">Draft: not finished</span>}
          {publishedAt && <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>}
          {shouldShowUpdated && <span>Updated {formatDate(updatedAt)}</span>}
          <span>{readingTime}</span>
          <ViewCounter slug={slug} initialCount={initialViewCount} />
          {coAuthors && coAuthors.length > 0 && <span>With {coAuthors.join(", ")}</span>}
          {tags && tags.length > 0 && (
            <ul aria-label="Tags" className="m-0 flex list-none flex-wrap gap-1.5 p-0 pt-3">
              {tags.map((tag) => (
                <li key={tag} className="rounded-full bg-[var(--g-ground-3)] px-3 py-1 text-sm">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <Link href="/blog" className="mt-auto pt-4 underline">
            All posts
          </Link>
        </div>
      }
    >
      <GraphSection id="post" label="Post">
        <article data-tile className="g-tile p-6 sm:p-10">
          {image && <BlogImage src={image} alt={title} className="mb-10" />}
          <div className="prose prose-lg max-w-[68ch] dark:prose-invert">
            <MDXContent source={post.content} />
          </div>
        </article>
      </GraphSection>
    </GraphPage>
  );
}
