import { getGroups } from "@/components/notebook/projects/data";
import faq from "@/data/faq.json";
import { EMAIL, LINKS, WHO } from "@/data/site";
import { TOOLS } from "@/data/tools";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

/** A plain-text summary of the site for AI tools. Google Search does not use it. */
export function GET() {
  const text = `# Mayank Malik

> ${WHO}

- Email: ${EMAIL}
- LinkedIn: ${LINKS.linkedin}
- GitHub: ${LINKS.github}

## Pages

- [About](${SITE}/about): his story as a comic
- [Work](${SITE}/work): every role, education and the tools that he uses
- [Projects](${SITE}/projects): all projects
- [Contact](${SITE}/contact): a letter form and common questions
- Resumes: [AI/ML](${SITE}/resume-ai-ml.pdf), [Applied AI](${SITE}/resume-applied-ai.pdf), [Full Stack](${SITE}/resume-full-stack.pdf)

${getGroups().map((g) => `## Projects: ${g.title}\n\n${g.items.map((p) => `- [${p.name}](${SITE}/projects/${p.slug}): ${p.text}`).join("\n")}`).join("\n\n")}

## Tools

${TOOLS.map(([group, tools]) => `- ${group}: ${tools.join(", ")}`).join("\n")}

## Questions

${faq.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
