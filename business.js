// Renders a business teaser page: header from content.js, log from ./updates.md
(function () {
  const S = window.SITE;
  const esc = window.esc;
  const $ = (id) => document.getElementById(id);

  // The folder name is the business slug, e.g. /hydroponics/ -> "hydroponics"
  const parts = location.pathname.split("/").filter(Boolean);
  if (parts.length && parts[parts.length - 1].endsWith(".html")) parts.pop();
  const slug = decodeURIComponent(parts[parts.length - 1] || "");
  const b = S.businesses.find((x) => x.slug === slug);

  if (!b) {
    $("b-name").textContent = "Business not found";
    $("entries").innerHTML = `<p class="muted">No business with the slug "${esc(slug)}" in content.js.</p>`;
    return;
  }

  document.title = `${b.name} · Progress · ${S.name}`;
  const status = (b.status || "Idea").toLowerCase();
  $("b-status").textContent = b.status || "Idea";
  $("b-status").className = `status ${status}`;
  $("b-panel").classList.add(`theme-${b.color || "gray"}`);
  $("b-name").textContent = b.name;
  $("b-pitch").textContent = b.pitch;
  $("b-about").textContent = b.about || "";

  const waitBtn = b.waitlistUrl
    ? `<a class="btn primary" href="${esc(b.waitlistUrl)}" target="_blank" rel="noopener">Join the waitlist</a>`
    : "";
  const siteBtn = b.url ? `<a class="btn" href="${esc(b.url)}" target="_blank" rel="noopener">Visit site ↗</a>` : "";
  $("b-cta").innerHTML = waitBtn + siteBtn;
  $("w-text").textContent = b.waitlistUrl
    ? "Be first to hear when it launches, with early access for people on the list. No spam, unsubscribe any time."
    : "The waitlist opens soon. Check back here for milestones.";
  $("w-cta").innerHTML = waitBtn || `<a class="btn" href="../">See my other businesses</a>`;

  // ---- Tiny Markdown renderer (headings, paragraphs, lists, images, links, bold, italic) ----
  const safe = (u) => (/^\s*(javascript|data):/i.test(u) ? "#" : u);
  const inline = (t) =>
    esc(t)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => `<img src="${safe(src)}" alt="${alt}" loading="lazy">`)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, href) => `<a href="${safe(href)}" target="_blank" rel="noopener">${txt}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");

  function renderBody(md) {
    const blocks = md.trim().split(/\n\s*\n/);
    return blocks
      .map((blk) => {
        const lines = blk.split("\n");
        if (lines.every((l) => /^\s*[-*]\s+/.test(l)))
          return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-*]\s+/, ""))}</li>`).join("")}</ul>`;
        if (/^###\s+/.test(blk)) return `<h4>${inline(blk.replace(/^###\s+/, ""))}</h4>`;
        if (/^!\[[^\]]*\]\([^)]+\)$/.test(blk.trim())) {
          const m = blk.trim().match(/^!\[([^\]]*)\]/);
          return `<figure>${inline(blk.trim())}${m[1] ? `<figcaption>${esc(m[1])}</figcaption>` : ""}</figure>`;
        }
        return `<p>${lines.map(inline).join("<br>")}</p>`;
      })
      .join("");
  }

  function formatDate(d) {
    const dt = new Date(d + "T12:00:00");
    return isNaN(dt) ? d : dt.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }

  fetch("updates.md", { cache: "no-cache" })
    .then((r) => (r.ok ? r.text() : ""))
    .then((md) => {
      md = md.replace(/<!--[\s\S]*?-->/g, ""); // instructions in comments are ignored
      const chunks = md.split(/^## /m).slice(1);
      if (!chunks.length) {
        $("entries").innerHTML = `<p class="muted">Milestones will be posted here as the project moves forward.</p>`;
        return;
      }
      $("entries").innerHTML = chunks
        .map((c) => {
          const nl = c.indexOf("\n");
          const head = (nl === -1 ? c : c.slice(0, nl)).trim();
          const body = nl === -1 ? "" : c.slice(nl + 1);
          const m = head.match(/^(\d{4}-\d{2}-\d{2})\s*(?:[·|—–-]\s*)?(.*)$/);
          const date = m ? m[1] : "";
          const title = m ? m[2] : head;
          return `<article class="entry">
            ${date ? `<time datetime="${date}">${esc(formatDate(date))}</time>` : ""}
            ${title ? `<h3>${inline(title)}</h3>` : ""}
            <div class="entry-body">${renderBody(body)}</div>
          </article>`;
        })
        .join("");
      // Hide pictures whose file isn't uploaded yet, instead of showing a broken image
      document.querySelectorAll("#entries img").forEach((img) =>
        img.addEventListener("error", () => (img.closest("figure") || img).remove())
      );
    })
    .catch(() => {
      $("entries").innerHTML = `<p class="muted">Couldn't load updates.</p>`;
    });
})();
