# Shreya Raj · Software Developer

**[Live portfolio](https://shreya-raj-portfolio-zeta.vercel.app/)** · [Recruiter view](https://shreya-raj-portfolio-zeta.vercel.app/recruiter)

I build Java backend services and full-stack applications with Angular, ASP.NET Core and SQL. This portfolio follows a request from the interface through APIs and business logic to storage.

[Résumé](public/Shreya_Raj_Resume.pdf) · [GitHub](https://github.com/rajshreya11) · [LinkedIn](https://www.linkedin.com/in/shreya-raj-4a0627212) · [Email](mailto:rajshreya2810@gmail.com)

![Desktop portfolio with an interactive four-layer System Core](docs/desktop.jpg)

## Explore the work

| Project | Interactive example | Implementation |
| --- | --- | --- |
| ShoppingKart | Change a cart quantity and inspect a sample API request | Angular, ASP.NET Core, Entity Framework Core, SQL Server |
| [Multilingual speech-to-text](https://github.com/rajshreya11/SpeechToText) | Edit and search sample Hindi-English transcripts | Angular, FastAPI, Faster-Whisper, PostgreSQL |
| Fake number plate detection | Step through region extraction and character recognition | Python, OpenCV, TensorFlow, Keras |

The examples run locally in the browser. They use sample data and illustrations, with no payment processing, microphone access or live model inference.

## System Core

<img align="right" src="docs/mobile.jpg" width="200" alt="Mobile layout with the four System Core controls">

The four boards represent frontend, APIs, backend and storage. Select a layer to see its technologies. The model uses procedural geometry, instanced supports, reflective materials and scroll-driven animation.

The page renders the professional content as HTML. WebGL loads only on supported devices. Small screens and reduced-motion preferences use a static render with the same layer controls.

- Open the command menu with **Ctrl + K** or **⌘ K**.
- Use the printable recruiter view at **/recruiter**.
- Switch between light and dark themes or turn off motion.

<br clear="right">

## Architecture

Next.js App Router pre-renders the routes. React client components manage the demos, keyboard commands, theme preference and scene lifecycle. The site uses strict TypeScript, Tailwind CSS and local fonts.

| Path | Responsibility |
| --- | --- |
| `app/data.ts` | Contact details, availability, work history, education and project records |
| `app/projects/[slug]/` | Statically generated case studies |
| `app/Core.tsx` and `app/Scene.tsx` | Fallbacks, React Three Fiber, Drei, Three.js and GSAP |
| `app/Demo.tsx` | Interactive examples and architecture walkthroughs |
| `app/seo.ts` | Canonical URLs, Open Graph and social cards |
| `public/` | Public résumé, board textures, previews and identity assets |
| `tests/` | Playwright browser journeys, viewport checks and axe accessibility tests |

## Run locally

Use Node.js 24 and npm. No credentials or environment variables are required for local development.

```sh
git clone https://github.com/rajshreya11/shreya-portfolio.git
cd shreya-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop the development server before testing the production build.

```sh
npm run check
npm run lint
npm run build
npm start
```

With Chrome installed and the production server running, use another terminal for the tests.

```sh
npm test
node tests/journeys.mjs
node tests/render.mjs
node tests/viewports.mjs
```

## Deploy and maintain

Vercel deploys pushes to `main` from the repository root with the Next.js preset and Node 24. The build reads Vercel’s production URL automatically. To use a custom domain, set `SITE_URL` to its public HTTPS origin before building.

- Edit professional information and contact links in `app/data.ts`. Check the introduction and availability copy in `app/page.tsx`.
- Replace `public/Shreya_Raj_Resume.pdf` only with a reviewed public copy.
- Add a unique project slug and matching architecture steps and details to the data file. Add its example to `app/Demo.tsx`, then extend the browser tests.
- Review branch previews before merging to `main`. For rollback, restore the previous known-good production deployment in Vercel and revert the corresponding change in Git.
