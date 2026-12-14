// Shared by every page: footer, visitor stats and the small helpers.
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  window.esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  if ($("brand")) $("brand").textContent = S.name;
  if ($("footer-name")) $("footer-name").textContent = `© ${new Date().getFullYear()} ${S.name}`;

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

})();
