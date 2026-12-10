import { Skeleton } from "@/components/ui/skeleton";

type PostsSkeletonProps = {
  rows?: number;
  showControls?: boolean;
};

export default function PostsSkeleton({ rows = 3, showControls = false }: PostsSkeletonProps) {
  return (
    <div className={showControls ? "flex flex-col gap-12" : undefined}>
      {showControls && (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-11 flex-1 rounded-none bg-panel" />
            <Skeleton className="h-11 w-24 rounded-none bg-panel" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Skeleton className="h-5 w-40 rounded-none bg-panel" />
            <Skeleton className="h-10 w-[150px] rounded-none bg-panel" />
          </div>
        </div>
      )}

      <ul className="flex flex-col border-b border-line">
        {Array.from({ length: rows }).map((_, index) => (
          <li
            key={index}
            className="grid gap-3 border-t border-line py-6 pl-4 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-6"
          >
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-24 rounded-none bg-panel" />
              <Skeleton className="h-3 w-16 rounded-none bg-panel" />
            </div>
            <div className="flex flex-col gap-3">
              <Skeleton className="h-5 w-3/4 rounded-none bg-panel" />
              <Skeleton className="h-10 w-full rounded-none bg-panel" />
              <div className="flex gap-1.5">
                <Skeleton className="h-5 w-14 rounded-none bg-panel" />
                <Skeleton className="h-5 w-14 rounded-none bg-panel" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
