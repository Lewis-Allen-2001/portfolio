# Lewis Allen - portfolio

My portfolio site: projects (headed by the Saints Row PC port), freelance services and background.
Built with Next.js 15 and Tailwind CSS, exported as a static site, so it needs no server or database.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Edit the content

Links, services, prices, skills and projects all live in `src/app/data/site.js`. Set `links.upwork` (and
optionally `links.email`) there, and the Hire me page's button switches to them.

## Deploy

`npm run build` writes the finished site to `out/`. On [Vercel](https://vercel.com), import this repository and
deploy: no settings needed.
