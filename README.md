# Portfolio

My personal site: the businesses I'm building and the open-source templates behind them.
Plain HTML, CSS and JavaScript, no build step, hosted free on GitHub Pages.

## Change what the site says
Everything lives in **`content.js`**: your name, intro, the five businesses, contact links
and the template list. Placeholders are marked `[TODO]`. Or just ask Claude:
*"Update business three in my portfolio to ..."*

- **Add a business:** copy one `{ ... }` block in `businesses`.
- **Add a template:** add it to `templates`, or just give the GitHub repo the topic
  `template` (or tick "Template repository" in its settings) and it appears automatically.

## Business pages (teasers only)
**This repo is public, including its full history.** Business pages are teasers:
the problem, the vision, the stage and a waitlist. Designs, CAD, specs, methods and
anything patentable stay out of this repo until the prototype and patent filings are done.
Keep that work in a separate **private** repo or folder.

Every business has a page at `yourdomain.com/<slug>/`, e.g. **projectsbycml.com/hydroponics/**.

```
hydroponics/
  index.html    the page itself (same for every business, don't edit)
  updates.md    milestones: the only file you edit
```

**Add a milestone:** open `<slug>/updates.md` and add at the top:

```markdown
## 2027-01-10 · First working prototype

One or two sentences on what was reached and what's next. Never how it works.
```

**Waitlist button:** create a free signup form (Tally or Google Forms) asking for name and
email, then paste its share link into that business's `waitlistUrl` in `content.js`.

**New business:** add a block to `businesses` in `content.js`, copy the `business-five`
folder to a folder named after the new slug, and clear its `updates.md`.

## Open source section
Templates and smaller projects go in `templates` in `content.js`. Any public repo of
yours with the GitHub topic `template` also appears automatically.

## Turn on hosting (once)
1. Make the repo public: **Settings → General → Danger Zone → Change visibility → Public**.
   (Free GitHub Pages needs a public repo.)
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch **main**, folder **/ (root)**, then **Save**.
3. After a minute the site is live at **https://topherml.github.io/portfolio/**.

## Use your Squarespace domain
In Squarespace: **Domains → your domain → DNS → DNS Settings**, delete the default
Squarespace records, then add:

| Type  | Host | Data |
|-------|------|------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| CNAME | www  | topherml.github.io |

Then in GitHub **Settings → Pages → Custom domain**, type your domain, **Save**, and once
the check passes tick **Enforce HTTPS**. DNS can take up to a day to update.
