// Mounts again on every route change: a light bar runs across the top and the page fades in (150 ms).
// Plain CSS (globals.css) on purpose: the page must show before the JavaScript arrives, also on a slow connection.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="page-bar" />
      <div className="page-fade flex grow flex-col">{children}</div>
    </>
  );
}
