# Praveen A. — Portfolio

A dark, 3D-inspired responsive portfolio built with React, Vite, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for production

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. Open `src/App.jsx`.
2. Update `PROFILE.email` with your real contact email.
3. Update `PROFILE.linkedin` with your LinkedIn profile URL.
4. Verify every project description, technology, and repository URL. Replace generic repository links with the exact project repositories.
5. Add your resume PDF as `public/resume.pdf`. The Download Resume link points to this file.
6. Update the project list if you want to add screenshots, live demos, or more repositories.

## GitHub integration

The GitHub section fetches public repositories from `https://api.github.com/users/praveen-140306/repos`. GitHub may rate-limit unauthenticated requests. The page includes a fallback link to the profile.

## Portfolio chatbot

The assistant is a lightweight, browser-side FAQ chatbot using the portfolio content in `qa` inside `src/App.jsx`. It does not call an external AI model or send messages to a server. To make it a real LLM/RAG chatbot, connect a secure backend API and keep API keys on the server, never in frontend code.

## Deploy

Push the project to GitHub and import it into Vercel. Use the default Vite build command `npm run build` and output directory `dist`.
