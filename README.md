# Mayank Malik: portfolio

The code of https://mayankmalik.vercel.app. The site looks like a hand-drawn notebook.

## Pages

| Page | What it shows |
|---|---|
| Home | A notebook with the newest projects |
| About | A comic strip about me |
| Work | Every job, club role and degree |
| Projects | A road with one building for each project, and the full story of each one |
| Contact | A letter that comes to my inbox |

The Resume link opens three versions: AI/ML, Applied AI and Full Stack.

## Built with

Next.js 14, React 18, TypeScript, Tailwind CSS and GSAP. The contact form uses Formspree. Vercel hosts the site.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3001. `.env.example` lists the optional settings.

## Where things are

- `src/app`: the pages
- `src/components/notebook`: the drawings, the styles and the motion
- `src/data`: the texts (projects, jobs, education, questions)
- `design/resume`: the sources of the resumes

## License

MIT, see `LICENSE.txt`. The texts, photos and resumes are about me: please do not use them as your own.
