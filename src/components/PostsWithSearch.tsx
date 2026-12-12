"use client";

import { PostSummary } from "@/lib/posts";
import { ArrowUpDown, Delete } from "lucide-react";
import { useState } from "react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Posts from "./Posts";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Switch } from "./ui/switch";

interface Props {
  posts: PostSummary[];
}

type SortOption = "newest" | "oldest" | "title" | "views";

export default function PostsWithSearch({ posts }: Props) {
  const [query, setQuery] = useState("");
  const [showDrafts, setShowDrafts] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filtered = posts
    .filter((post) => {
      // Filter out drafts if toggle is off
      if (!showDrafts && post.draft) {
        return false;
      }

      // Search filter
      const haystack = [post.title, post.summary, ...(post.tags || [])]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query.toLowerCase());
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return (b.publishedAt || "0000-01-01").localeCompare(
            a.publishedAt || "0000-01-01",
          );
        case "oldest":
          return (a.publishedAt || "0000-01-01").localeCompare(
            b.publishedAt || "0000-01-01",
          );
        case "title":
          return a.title.localeCompare(b.title);
        case "views":
          return (b.views ?? 0) - (a.views ?? 0);
        default:
          return 0;
      }
    });

  const resetFilter = () => setQuery("");

  const draftCount = posts.filter((post) => post.draft).length;

  return (
    <div className="flex flex-col gap-12">
      <ScrollReveal className="space-y-4" y={20}>
        {/* Search row */}
        <div className="flex items-center gap-3">
          <label htmlFor="post-search" className="sr-only">
            Search posts
          </label>
          <div className="relative flex-1">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-hud"
            >
              &gt;
            </span>
            <Input
              id="post-search"
              type="search"
              placeholder="Search by title or tag"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-8 font-mono text-sm"
            />
          </div>
          <Button
            size="sm"
            variant="outline"
            className="h-11"
            onClick={resetFilter}
            disabled={query.length === 0}
          >
            Clear
            <Delete className="ml-2 size-4" />
          </Button>
        </div>

        {/* Controls row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Draft toggle */}
          <div className="flex items-center space-x-2">
            <Switch
              id="show-drafts"
              checked={showDrafts}
              onCheckedChange={setShowDrafts}
              disabled={draftCount === 0}
            />
            <Label
              htmlFor="show-drafts"
              className={`hud whitespace-nowrap ${draftCount === 0 ? "" : "cursor-pointer text-bone"}`}
            >
              Show drafts ({draftCount})
            </Label>
          </div>

          {/* Sort control */}
          <div className="flex items-center space-x-2">
            <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            <span className="hud">Sort</span>
            <Select
              value={sortBy}
              onValueChange={(value: SortOption) => setSortBy(value)}
            >
              <SelectTrigger aria-label="Sort posts" className="surface-panel h-10 w-[150px] border-line bg-panel/70 font-mono text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="oldest">Oldest</SelectItem>
                <SelectItem value="title">A-Z</SelectItem>
                <SelectItem value="views">Most views</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </ScrollReveal>

      <Posts posts={filtered} />
    </div>
  );
}
