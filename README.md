# LASER Blog — Lending Decisioning: Close Your Innovation Gap

Next.js 14 (Pages Router) site for the LASER Credit Access blog post, ready to push to GitHub and deploy on Vercel. Includes standalone Markdown and Salesforce-ready HTML copies for Experience Cloud / CMS import.

## Project layout

```
blog-site/
├── pages/
│   ├── _app.js
│   ├── _document.js
│   └── blog/
│       └── lending-decisioning.js      ← the blog post page
├── public/
│   └── images/                         ← all 6 blog images (PNG)
├── styles/
│   └── globals.css                     ← LASER brand styles
├── content/
│   ├── lending-decisioning.md          ← standalone Markdown (frontmatter + body)
│   └── lending-decisioning-salesforce.html  ← inline-styled HTML for Salesforce CMS
├── package.json
├── next.config.js                      ← redirects "/" → "/blog/lending-decisioning"
├── vercel.json
├── DEPLOYMENT.md                       ← push + deploy walkthrough
└── .gitignore
```

## What's included in the blog page

- H1, H2 headings, 2,500+ word body, 4-FAQ block
- 6 images inserted at the exact placements called out in the source doc
- `<link rel="canonical">` → `https://lasercreditaccess.com/blog/lending-decisioning`
- Meta tags (description, OG, Twitter)
- JSON-LD schema: Article, BreadcrumbList, FAQPage
- LASER brand palette (`#134c98`, `#6588bc`, `#bec4dc`, `#f37359`, `#a7a9ac`)

## Local preview

```bash
cd blog-site
npm install
npm run dev
```

Open <http://localhost:3000> — the root redirects to `/blog/lending-decisioning`.

## Deploy

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full push-to-GitHub + Vercel walkthrough.

## Salesforce Experience Cloud / CMS compatibility

You have three compatible output formats — pick whichever fits your Salesforce workflow:

| File | Use when |
|---|---|
| `pages/blog/lending-decisioning.js` | You're hosting the blog on Vercel and linking to it from Salesforce, or iframing the Vercel URL into an Experience Cloud page. |
| `content/lending-decisioning.md` | You have a Salesforce CMS Markdown workflow, or are importing via an ETL/Metadata API pipeline. |
| `content/lending-decisioning-salesforce.html` | You want to paste directly into a **Rich Content Editor** or **HTML** component inside Experience Builder / Salesforce CMS. All styles are inline so they survive sanitization. |

**Image hosting for Salesforce CMS path:** upload the 6 PNGs from `public/images/` into Salesforce CMS as assets, then find-and-replace the `/images/…` paths in the HTML file with your CMS asset URLs.
