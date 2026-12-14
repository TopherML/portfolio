(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.title = `${S.name} · Portfolio`;
  $("brand").textContent = S.name;
  $("footer-name").textContent = `© ${new Date().getFullYear()} ${S.name}`;
  $("headline").textContent = S.headline;
  $("intro").textContent = S.intro;

  // Businesses
  $("business-grid").innerHTML = S.businesses
    .map((b) => {
      const status = (b.status || "Idea").toLowerCase();
      const link = b.url
        ? `<a class="card-link" href="${esc(b.url)}" target="_blank" rel="noopener">Visit site →</a>`
        : `<span class="card-link muted">Site coming soon</span>`;
      const tags = (b.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
      return `<article class="card">
        <div class="card-top"><span class="status ${esc(status)}">${esc(b.status)}</span></div>
        <h3>${esc(b.name)}</h3>
        <p>${esc(b.pitch)}</p>
        <div class="tags">${tags}</div>
        ${link}
      </article>`;
    })
    .join("");

  // Templates: render the configured list, then enrich from GitHub.
  const user = S.githubUser;
  const byRepo = new Map(S.templates.map((t) => [t.repo.toLowerCase(), { ...t }]));

  function renderTemplates() {
    $("template-grid").innerHTML = [...byRepo.values()]
      .map((t) => {
        const url = t.html_url || `https://github.com/${user}/${t.repo}`;
        const meta = [
          t.language ? `<span>${esc(t.language)}</span>` : "",
          typeof t.stars === "number" ? `<span>★ ${t.stars}</span>` : "",
        ].join("");
        const link = t.comingSoon
          ? `<span class="card-link muted">Coming soon</span>`
          : `<a class="card-link" href="${esc(url)}" target="_blank" rel="noopener">View on GitHub →</a>`;
        return `<article class="card template">
          <div class="card-top"><span class="repo">${esc(user)}/${esc(t.repo)}</span></div>
          <h3>${esc(t.title || t.repo)}</h3>
          <p>${esc(t.description || "")}</p>
          <div class="meta">${meta}</div>
          ${link}
        </article>`;
      })
      .join("");
  }
  renderTemplates();

  fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`)
    .then((r) => (r.ok ? r.json() : []))
    .then((repos) => {
      for (const r of repos) {
        const key = r.name.toLowerCase();
        const isTemplate = r.is_template || (r.topics || []).includes("template");
        if (!byRepo.has(key) && !isTemplate) continue;
        const t = byRepo.get(key) || { repo: r.name, title: r.name.replace(/[-_]/g, " ") };
        t.description = t.description || r.description;
        t.html_url = r.html_url;
        t.comingSoon = false;
        t.language = r.language;
        t.stars = r.stargazers_count;
        byRepo.set(key, t);
      }
      renderTemplates();
    })
    .catch(() => {});

  // Visitor stats (GoatCounter): only loads once a site code is set in content.js
  if (S.goatcounterCode && /^[a-z0-9-]+$/i.test(S.goatcounterCode)) {
    const gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.dataset.goatcounter = `https://${S.goatcounterCode}.goatcounter.com/count`;
    document.body.appendChild(gc);

    // Public total-visits counter in the footer (needs "Allow adding visitor
    // counts on your website" ticked in GoatCounter settings).
    fetch(`https://${S.goatcounterCode}.goatcounter.com/counter/TOTAL.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || d.count == null) return;
        const el = $("visits");
        el.textContent = ` · ${d.count} visits`;
        el.hidden = false;
      })
      .catch(() => {});
  }

  // Contact
  const contact = [];
  if (S.email) contact.push(`<a class="btn primary" href="mailto:${esc(S.email)}">Email me</a>`);
  if (S.newsletterUrl)
    contact.push(`<a class="btn" href="${esc(S.newsletterUrl)}" target="_blank" rel="noopener">Join the newsletter</a>`);
  for (const l of S.links || [])
    contact.push(`<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`);
  $("contact-links").innerHTML = contact.join("");
})();
