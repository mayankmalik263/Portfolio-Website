import Link from "next/link";
import GraphPage from "@/components/graph/GraphPage";

export default function NotFound() {
  return (
    <GraphPage
      cmd="git checkout this-page"
      title="404. Page not found"
      aside={
        <div className="flex h-full flex-col justify-end gap-3 p-6 sm:p-8">
          <Link href="/" className="g-btn g-btn--solid justify-center">
            Home
          </Link>
          <Link href="/projects" className="g-btn g-btn--line justify-center">
            Projects
          </Link>
        </div>
      }
    />
  );
}
