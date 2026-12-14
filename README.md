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
