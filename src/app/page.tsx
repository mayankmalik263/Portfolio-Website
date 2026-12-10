import Communities from "@/components/Communities";
import LocationMap from "@/components/LocationMap";
import Posts from "@/components/Posts";
import PostsSkeleton from "@/components/PostsSkeleton";
import Reveal from "@/components/Reveal";
import SkillsExplorer from "@/components/SkillsExplorer";
import ArenaHeading from "@/components/arena/ArenaHeading";
import BoldHero from "@/components/bold/BoldHero";
import FeaturedStrip, { type StripItem } from "@/components/bold/FeaturedStrip";
import Venn from "@/components/bold/Venn";
import WorkList, { type WorkItem } from "@/components/bold/WorkList";
import { getPosts } from "@/lib/posts";
import { projectSchema } from "@/lib/schemas";
import { Suspense } from "react";

import homeContent from "@/data/home.json";
import projectData from "@/data/projects.json";

const LIMIT = 2;

async function RecentPosts() {
  const posts = (await getPosts())
    .filter((post) => !post.draft)
    .slice(0, LIMIT);
  return <Posts posts={posts} />;
}

const projects = projectSchema.parse(projectData).projects;
const shortName = (name: string) => name.split(" — ")[0];

// The first two sentences of a description, for the preview card.
const firstSentences = (text: string) =>
  (text.match(/[^.!?]+[.!?]+/g) ?? [text]).slice(0, 2).join("").trim();

// Projects with a screenshot, in the order of projects.json (newest first).
const withImages = projects.filter((p) => p.media.some((m) => m.type === "image"));

const work: WorkItem[] = withImages.map((p) => {
  const image = p.media.find((m) => m.type === "image")!;
  return {
    slug: p.slug,
    name: shortName(p.name),
    context: p.context,
    line: firstSentences(p.description),
    stack: p.tags.slice(0, 5).join(", "),
    src: image.src,
    alt: image.alt ?? `${shortName(p.name)} screenshot`,
  };
});

// Every screenshot, one tile each, up to six.
const strip: StripItem[] = withImages
  .flatMap((p) =>
    p.media
      .filter((m) => m.type === "image")
      .map((m) => ({
        slug: p.slug,
        name: shortName(p.name),
        label: p.name.split(" — ")[1] ?? p.context,
        src: m.src,
        alt: m.alt ?? `${shortName(p.name)} screenshot`,
      })),
  )
  .slice(0, 6);

export default function Home() {
  return (
    <article className="flex flex-col">
      <BoldHero
        description={homeContent.introduction.description}
        status={homeContent.introduction.status}
      />

      <FeaturedStrip items={strip} />

      <WorkList items={work} total={projects.length} />

      <Venn />

      <div className="shell flex flex-col gap-28 pb-24">
        <Reveal className="flex flex-col gap-8">
          <ArenaHeading title="Skills, with proof">
            Pick a skill to see the projects where I used it.
          </ArenaHeading>
          <SkillsExplorer />
        </Reveal>

        <Reveal className="flex flex-col gap-8">
          <ArenaHeading title="Communities I lead" href="/work" linkText="All roles">
            PR, sponsorship and student leadership at UPES, in numbers.
          </ArenaHeading>
          <Communities />
        </Reveal>

        <Reveal className="flex flex-col gap-8">
          <ArenaHeading title="Where I can work">
            Remote, or on-site across Uttarakhand, Haryana and Delhi NCR.
          </ArenaHeading>
          <LocationMap />
        </Reveal>

        <Reveal className="flex flex-col gap-8">
          <ArenaHeading title="Recent posts" href="/blog" linkText="All posts" />
          <Suspense fallback={<PostsSkeleton rows={LIMIT} />}>
            <RecentPosts />
          </Suspense>
        </Reveal>
      </div>
    </article>
  );
}
