import { z } from "zod";

/* The shape of the data files. A wrong entry stops the build. */

const text = z.string();
const url = text.url();
const webLink = z.object({ name: text, href: url, icon: text });

/* The letter on the Contact page. */
export const ContactFormSchema = z.object({
  name: text.trim().min(1, "Please write your name.").min(2, "Please use at least 2 letters."),
  email: text.trim().min(1, "Please write your email.").email("This email does not look right."),
  message: text.trim().min(1, "Please write a message."),
});
export type Letter = z.infer<typeof ContactFormSchema>;

/* projects.json */
const media = z.object({
  type: z.enum(["image", "video"]),
  src: text,
  alt: text.optional(),
  /** Pixel size of a picture. The project page shows each picture in its own shape. */
  width: z.number().optional(),
  height: z.number().optional(),
  poster: text.optional(),
  /** Small muted copy of a video. */
  preview: text.optional(),
  /** One word below the picture. */
  label: text.optional(),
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
    name: text,
    /** Section on /projects. The first three are the services in data/about.ts. */
    category: z.enum(["agents", "web", "data", "games"]),
    context: text.default("Personal project"),
    description: text,
    /** The long write-up, one string for each paragraph. */
    details: text.array().optional(),
    href: url.optional(),
    image: text.optional(),
    tags: text.array(),
    links: webLink.array(),
    media: media.array().default([]),
  })
  .transform((p) => ({ ...p, slug: slugify(p.name) }));
export type Project = z.infer<typeof project>;
export const projectSchema = z.object({ projects: project.array() });

/* career.json and education.json: a place and the roles there. */
const role = z.object({
  title: text,
  start: text,
  /** "Present" for a role that goes on. */
  end: text,
  description: text.array().optional(),
  highlights: text.array().optional(),
  links: webLink.array().optional(),
  category: z.enum(["tech", "leadership", "pr", "communities"]).optional(),
});
export type ExperiencePosition = z.infer<typeof role>;

const place = z.object({ name: text, href: text, logo: text, positions: role.array().min(1) });
export type Experience = z.infer<typeof place>;
export const careerSchema = z.object({ career: place.array() });
export const educationSchema = z.object({ education: place.array() });
