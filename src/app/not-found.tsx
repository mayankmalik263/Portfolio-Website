import Link from "next/link";
import GraphPage from "@/components/graph/GraphPage";

export default function NotFound() {
  return (
    <GraphPage
      cmd="git checkout this-page"
      title="404. Page not found"
      note="This page does not exist. I may have moved or deleted it. Go back to the home page, or look at the projects."
      aside={
        <div className="flex h-full flex-col justify-end gap-3 p-6 sm:p-8">
          <Link href="/" className="g-btn g-btn--solid justify-center">
            Back to home
          </Link>
          <Link href="/projects" className="g-btn g-btn--line justify-center">
            See the projects
          </Link>
        </div>
      }
    />
  );
}
