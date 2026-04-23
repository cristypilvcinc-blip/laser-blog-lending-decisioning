# Push to GitHub → Deploy to Vercel

End-to-end walkthrough. Replace `YOUR-GH-USERNAME` and `laser-blog-lending-decisioning` with whatever you prefer.

---

## 1. Local sanity check (optional but recommended)

```bash
cd "/Users/cristypil/Downloads/Lending Decisioning - for GitHub-Vercel Deployment/blog-site"
npm install
npm run dev
```

Visit <http://localhost:3000> — it should redirect to `/blog/lending-decisioning` and show the rendered post with all 6 images. Stop the server with `Ctrl+C` when satisfied.

---

## 2. Initialize the git repo

```bash
cd "/Users/cristypil/Downloads/Lending Decisioning - for GitHub-Vercel Deployment/blog-site"
git init
git add .
git commit -m "Initial commit: lending decisioning blog post"
git branch -M main
```

---

## 3. Create the GitHub repo

**Option A — GitHub CLI (fastest):**
```bash
gh repo create laser-blog-lending-decisioning --public --source=. --remote=origin --push
```

**Option B — Web UI:**
1. Go to <https://github.com/new>
2. Repository name: `laser-blog-lending-decisioning`
3. Leave "Initialize this repository" **unchecked** (we already committed)
4. Click **Create repository**
5. Copy the HTTPS URL, then back in your terminal:

```bash
git remote add origin https://github.com/YOUR-GH-USERNAME/laser-blog-lending-decisioning.git
git push -u origin main
```

---

## 4. Deploy to Vercel

**Option A — Vercel dashboard (recommended for first deploy):**
1. Go to <https://vercel.com/new>
2. Click **Import Git Repository** → pick `laser-blog-lending-decisioning`
3. Vercel auto-detects Next.js. Accept all defaults:
   - **Framework Preset:** Next.js
   - **Build Command:** `next build`
   - **Output Directory:** (leave default)
   - **Install Command:** `npm install`
4. Click **Deploy**
5. Wait ~60 seconds. You'll get a URL like `https://laser-blog-lending-decisioning.vercel.app`

**Option B — Vercel CLI:**
```bash
npm i -g vercel
vercel login
vercel            # preview deploy
vercel --prod     # production deploy
```

---

## 5. Verify the deploy

Open the production URL and check:
- `/` redirects to `/blog/lending-decisioning`
- All 6 images load
- View source → `<link rel="canonical" href="https://lasercreditaccess.com/blog/lending-decisioning">` is present
- View source → three `<script type="application/ld+json">` blocks (Article, Breadcrumb, FAQ)

Validate schema with Google's Rich Results Test: <https://search.google.com/test/rich-results>

---

## 6. (Optional) Attach a custom domain

If you want the post served from `blog.lasercreditaccess.com` or similar:
1. Vercel project → **Settings → Domains** → **Add** → enter the subdomain
2. Add the CNAME Vercel gives you to your DNS provider
3. Wait for DNS to propagate (minutes to hours)

**Note:** because `lasercreditaccess.com` is a Salesforce Experience Cloud site, you probably do **not** want to put the Vercel deploy at the apex domain. Recommended patterns:
- Use `blog.lasercreditaccess.com` for Vercel and link from Salesforce nav
- Or keep the canonical on Salesforce and use Vercel as a staging/preview environment

---

## 7. Continuous deployment

Once connected, every `git push` to `main` auto-deploys to production. Pushes to other branches get automatic preview URLs.

```bash
git add .
git commit -m "Update blog copy"
git push
```

---

## 8. Publishing to Salesforce CMS (alternative path)

If you're publishing directly inside Salesforce instead of (or in addition to) Vercel:

1. In Experience Builder, open the target page (or create a new CMS article for path `/blog/lending-decisioning`)
2. Upload the 6 images from `public/images/` into **CMS Workspaces → Content → Images**
3. Open `content/lending-decisioning-salesforce.html`, find/replace the six `/images/…` paths with the Salesforce asset URLs you just uploaded
4. Drop a **Rich Content Editor** or **HTML** component onto the page and paste the edited HTML
5. Paste the two `<script type="application/ld+json">` blocks from the bottom of that file into an **HTML Head Markup** component (Experience Builder → Settings → Advanced → Head Markup) or the page-level head component for your template
6. Set the page's canonical URL to `https://lasercreditaccess.com/blog/lending-decisioning`
7. Publish

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `npm install` fails with engine error | Upgrade Node to ≥ 18.17: `nvm install 20 && nvm use 20` |
| Images 404 on Vercel | Confirm they're committed: `git ls-files public/images/` should list 6 PNGs |
| Vercel build fails | Check the deploy log for the first red line — usually a missing dependency or syntax typo |
| Canonical not appearing | Hard-refresh (Cmd+Shift+R) — Next.js caches aggressively in dev |
