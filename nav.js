/* Shared top navigation for the data room, in the IAM brand (guide v4): Obsidian Ink bar,
   favicon tile + IAM wordmark, Plus Jakarta Sans, Telemetry Steel marker on the current page.
   Styles are injected as one <style> block keyed to #dr-nav, so it works on every page
   regardless of which stylesheet the page loads. This file also loads the brand fonts and
   the tab icon for every page, and tags purely numeric table cells for monospace figures. */
(function () {
  // "|" entries render as a thin separator between logical groups.
  var pages = [
    ["index.html", "Intelligent Asset Management", true],
    ["product.html", "Product"],
    ["architecture.html", "Architecture"],
    ["structure.html", "Structure"],
    ["pricing.html", "Pricing"],
    ["|"],
    ["market.html", "Market"],
    ["competitive.html", "Competitive"],
    ["painpoints.html", "Pain Points"],
    ["nevi.html", "NEVI"],
    ["roi.html", "ROI"],
    ["|"],
    ["financials.html", "Financials"],
    ["gtm.html", "GTM"],
    ["exit.html", "Exit"],
    ["risks.html", "Risks"],
    ["|"],
    ["outreach.html", "Outreach"],
    ["team.html", "Team"],
    ["brand.html", "Brand"],
    ["|"],
    ["executive-brief.html", "Brief"],
    ["one-pager.html", "1-Pager"]
  ];
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (here === "") here = "index.html";

  var head = document.head || document.getElementsByTagName("head")[0];
  function addLink(attrs) {
    var l = document.createElement("link");
    for (var k in attrs) l.setAttribute(k, attrs[k]);
    head.appendChild(l);
  }
  // Brand fonts (Plus Jakarta Sans + JetBrains Mono), once per page.
  if (!document.querySelector('link[href*="Plus+Jakarta+Sans"]')) {
    addLink({ rel: "preconnect", href: "https://fonts.googleapis.com" });
    addLink({ rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" });
    addLink({ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" });
  }
  // Tab icon, unless the page sets its own (brand.html switches it per product).
  if (!document.querySelector('link[rel~="icon"]')) {
    addLink({ rel: "icon", type: "image/svg+xml", href: "assets/logos/svg/iam-favicon-umbrella.svg?v=5" });
    addLink({ rel: "icon", type: "image/png", sizes: "64x64", href: "assets/logos/favicon-64.png?v=5" });
  }

  var CSS =
    "#dr-nav{position:sticky;top:0;z-index:50;background:#111;border-bottom:1px solid #000;" +
      "font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif}" +
    "#dr-nav .dr-wrap{max-width:980px;margin:0 auto;padding:10px 28px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 15px}" +
    "#dr-nav a{text-decoration:none;font-size:13px;font-weight:500;letter-spacing:0;color:#B4BCC8;transition:color .12s}" +
    "#dr-nav a:hover{color:#fff}" +
    "#dr-nav a.dr-here{color:#fff;font-weight:600;box-shadow:inset 0 -2px 0 #9DB4D6;padding-bottom:3px}" +
    "#dr-nav a.dr-brand{display:inline-flex;align-items:center;gap:8px;margin-right:8px;color:#fff}" +
    "#dr-nav a.dr-brand img{width:26px;height:26px;display:block}" +
    "#dr-nav .dr-word{font-size:17px;font-weight:800;letter-spacing:-.03em;line-height:1}" +
    "#dr-nav .dr-sub{font-family:'JetBrains Mono',ui-monospace,SFMono-Regular,monospace;font-size:9.5px;font-weight:500;" +
      "text-transform:uppercase;letter-spacing:.13em;color:#8A93A0;line-height:1}" +
    "#dr-nav a.dr-brand.dr-here{box-shadow:none;padding-bottom:0}" +
    "#dr-nav .dr-sep{width:1px;height:14px;background:#3A3F47}" +
    "@media (max-width:640px){#dr-nav .dr-wrap{padding:10px 18px;gap:6px 13px}#dr-nav .dr-sub{display:none}}" +
    "@media print{#dr-nav{display:none}}";

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  // Purely numeric cells ($1.2M, 97%, 4.2 hrs, 1,250, ~3x) get the mono figure style from style.css.
  var NUM = /^[\s~≈<>≤≥+\-−–$€£%.,:\/()0-9]*[0-9][\s~≈<>≤≥+\-−–$€£%.,:\/()0-9]*(k|K|M|B|bn|x|X|pp|bps|yr|yrs|mo|hrs?|days?|wks?)?\s*$/;
  function tagNumbers() {
    var cells = document.querySelectorAll("main td, main th:not(thead th)");
    for (var i = 0; i < cells.length; i++) {
      var t = cells[i].textContent.trim();
      if (t && t.length <= 24 && NUM.test(t)) cells[i].classList.add("num");
    }
  }

  function build() {
    if (document.getElementById("dr-nav")) return;
    if (!document.getElementById("dr-nav-css")) {
      var st = document.createElement("style");
      st.id = "dr-nav-css";
      st.textContent = CSS;
      head.appendChild(st);
    }
    var nav = document.createElement("nav");
    nav.id = "dr-nav";
    nav.setAttribute("aria-label", "Data room");
    var html = '<div class="dr-wrap">';
    pages.forEach(function (p) {
      if (p[0] === "|") { html += '<span class="dr-sep" aria-hidden="true"></span>'; return; }
      var file = p[0], label = p[1], brand = p[2], cur = (file === here);
      var cls = (brand ? "dr-brand" : "") + (cur ? " dr-here" : "");
      var aria = cur ? ' aria-current="page"' : "";
      if (brand) {
        html += '<a href="' + file + '" class="' + cls + '"' + aria + ' aria-label="IAM data room home" title="' + esc(label) + ': data room home">' +
          '<img src="assets/logos/svg/iam-favicon-umbrella.svg?v=5" alt="" width="26" height="26"/>' +
          '<span class="dr-word" aria-hidden="true">IAM</span><span class="dr-sub">Data Room</span></a>';
      } else {
        html += '<a href="' + file + '" class="' + cls + '"' + aria + '>' + esc(label) + '</a>';
      }
    });
    html += '</div>';
    nav.innerHTML = html;
    document.body.insertBefore(nav, document.body.firstChild);
    tagNumbers();
  }

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);
})();
