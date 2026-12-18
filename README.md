# Lewis Allen - portfolio

My portfolio site: projects (headed by the Saints Row PC port), freelance services and background.
Built with Next.js 16, React 19, TypeScript and Tailwind CSS, exported as a static site, so it needs no server or
database.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint
npx tsc --noEmit   # type-check
npm run build      # static site in out/
```

## Edit the content

Links, services, prices, skills, projects and the Hire me example all live in `src/app/data/site.ts`. Each kind of
entry has a type at the top of that file (`Project`, `Service`, `SkillGroup`…), so a typo or a missing field shows up
as an error in your editor instead of a broken page. Set `links.upwork` (and optionally `links.email`) there, and the
Hire me page's button switches to them.

Pictures in `public/` must go through `asset("/...")` so they keep working under `/portfolio/` on GitHub Pages.

