import dynamicIconImports from "lucide-react/dynamicIconImports";
import { z } from "zod";

export const ContactFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required." })
    .min(2, { message: "Must be at least 2 characters." }),
  email: z
    .string()
    .min(1, { message: "Email is required." })
    .email("Invalid email."),
  message: z.string().min(1, { message: "Message is required." }),
});

const iconLink = z.object({
  name: z.string(),
  href: z.string().url(),
  icon: z.custom<keyof typeof dynamicIconImports>(),
});
export type IconLink = z.infer<typeof iconLink>;

const media = z.object({
  type: z.enum(["image", "video"]),
  src: z.string(),
  alt: z.string().optional(),
  /** Pixel size of a picture. The project page shows each picture in its own shape. */
  width: z.number().optional(),
  height: z.number().optional(),
  poster: z.string().optional(),
  /** Small muted copy of a video for the card hover. */
  preview: z.string().optional(),
  /** Short caption for the numbered card on the project page. */
  label: z.string().optional(),
});
export type Media = z.infer<typeof media>;

const slugify = (s: string) =>
  s
    .split(" — ")[0]
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const project = z
  .object({
    name: z.string(),
    /** Section on /projects. The first three are the services in data/about.ts. */
    category: z.enum(["agents", "web", "data", "games"]),
    context: z.string().default("Personal project"),
    description: z.string(),
    // Longer write-up for the project page, one string per paragraph; cards use `description`.
    details: z.array(z.string()).optional(),
    href: z.string().url().optional(),
    image: z.string().optional(),
    tags: z.array(z.string()),
    links: z.array(iconLink),
    media: z.array(media).default([]),
  })
  .transform((p) => ({ ...p, slug: slugify(p.name) }));
export const projectSchema = z.object({ projects: z.array(project) });
export type Project = z.infer<typeof project>;

const experiencePosition = z.object({
  title: z.string(),
  start: z.string(),
  end: z.string().optional(),
  description: z.array(z.string()).optional(),
  // Curated impact bullets shown on the home page; `description` stays the full record.
  highlights: z.array(z.string()).optional(),
  links: z.array(iconLink).optional(),
  category: z.enum(["tech", "leadership", "pr", "communities"]).optional(),
});
export type ExperiencePosition = z.infer<typeof experiencePosition>;

const experience = z.object({
  name: z.string(),
  href: z.string(),
  logo: z.string(),
  positions: z.array(experiencePosition).min(1),
});
export type Experience = z.infer<typeof experience>;

export const careerSchema = z.object({ career: z.array(experience) });
export const educationSchema = z.object({ education: z.array(experience) });
