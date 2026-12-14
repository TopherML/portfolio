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

## Progress pages (build in public)
Every business has its own page at `yourdomain.com/<slug>/`, e.g.
**projectsbycml.com/hydroponics/**. Each card on the homepage links to it.

```
hydroponics/
  index.html    the page itself (same for every business, don't edit)
  updates.md    the progress log: the only file you edit
  images/       CAD renders and photos for the log
```

**Add an update:** open `<slug>/updates.md` and add at the top:

```markdown
## 2026-12-21 · Short title

A few short paragraphs. Blank line between paragraphs.

![Caption shown under the picture](images/render-2.jpg)
```

On GitHub you can do this in the browser: open the file, click the pencil, edit, then
**Commit changes**. To add a picture, open the `images` folder, then **Add file → Upload files**.

**Waitlist button:** create a free signup form (Tally or Google Forms) asking for name and
email, then paste its share link into that business's `waitlistUrl` in `content.js`.
The button appears on its progress page as soon as the link is there.

**New business:** add a block to `businesses` in `content.js`, copy the `business-five`
folder to a folder named after the new slug, and clear its `updates.md`.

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
