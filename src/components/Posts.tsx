import { PostSummary } from "@/lib/posts";
import { formatDate, formatViews } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { Badge } from "./ui/Badge";

const MAX_TAGS_DISPLAYED = 3;

interface Props {
  posts: PostSummary[];
}

/** Post rows: date on the left, title and summary in the middle, a sodium bar grows on hover. */
export default function Posts({ posts }: Props) {
  if (posts.length === 0) {
    return <p className="hud border-y border-line py-8">No posts found.</p>;
  }

  return (
    <ScrollReveal as="ul" className="flex flex-col border-b border-line">
      {posts.map((post) => {
        const viewCount = typeof post.views === "number" ? post.views : 0;
        const date = post.updatedAt ?? post.publishedAt;
        return (
          <li key={post.slug} className="border-t border-line">
            <Link href={`/blog/${post.slug}`} className="group relative block">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-sodium transition-[transform,width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-y-100 group-active:w-1 group-active:scale-y-100"
              />
              <article className="grid gap-3 py-6 pl-4 pr-1 transition-colors duration-200 group-hover:bg-panel/60 group-active:bg-panel group-active:duration-75 sm:grid-cols-[8.5rem_minmax(0,1fr)_auto] sm:gap-6">
                <div className="hud flex flex-row gap-3 sm:flex-col sm:gap-1">
                  {date && (
                    <time dateTime={date}>
                      {post.updatedAt ? "Updated " : ""}
                      {formatDate(date)}
                    </time>
                  )}
                  <span>{post.readingTime}</span>
                  <span>{formatViews(viewCount)} views</span>
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                  <div className="flex items-start gap-3">
                    <h3 className="text-pretty text-lg font-semibold leading-snug transition-colors duration-200 group-hover:text-sodium">
                      {post.title}
                    </h3>
                    {post.draft && (
                      <Badge variant="outline" className="mt-1 shrink-0">
                        Draft
                      </Badge>
                    )}
                  </div>
                  {post.summary && (
                    <p className="line-clamp-2 text-sm leading-relaxed text-bone/70">{post.summary}</p>
                  )}
                  {(post.tags?.length ?? 0) > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, MAX_TAGS_DISPLAYED).map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                      {post.tags.length > MAX_TAGS_DISPLAYED && (
                        <Badge variant="outline">+{post.tags.length - MAX_TAGS_DISPLAYED}</Badge>
                      )}
                    </div>
                  )}
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className="hidden size-5 text-hud transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sodium sm:block"
                />
              </article>
            </Link>
          </li>
        );
      })}
    </ScrollReveal>
  );
}
