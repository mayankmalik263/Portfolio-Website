import projectsData from "@/data/projects.json";
import { projectSchema } from "@/lib/schemas";

export async function GET() {
  const baseUrl = "https://mayankmalik.vercel.app";

  // Static routes
  const staticRoutes = [
    "/",
    "/about",
    "/work",
    "/projects",
    "/contact",
    "/privacy",
  ].map((route) => `${baseUrl}${route}`);
  const projectRoutes = projectSchema
    .parse(projectsData)
    .projects.map((p) => `${baseUrl}/projects/${p.slug}`);

  const allRoutes = [...staticRoutes, ...projectRoutes];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map((url) => {
    return `  <url>
    <loc>${url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
  })
  .join("\n")}
</urlset>`.trim();

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
