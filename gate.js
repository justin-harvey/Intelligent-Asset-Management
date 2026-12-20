/* Lightweight client-side gate for the data room.
   NOTE: obscurity-grade only — the page source is still fetchable directly.
   Replace with Netlify password protection / Identity for real access control.
   Password is checked by SHA-256 so the literal never appears in source. */
(function () {
  var HASH = "a833bf726937b154114a299f100ee4eaa7f12ade82b1901f9d98c721df8bf5e4";
  var KEY = "dr_ok_v1";
  if (sessionStorage.getItem(KEY) === "1") return;

  // Hide the document until unlocked.
  var hideStyle = document.createElement("style");
  hideStyle.id = "dr-gate-hide";
  hideStyle.textContent = "body>*:not(#dr-gate){display:none!important}";
  (document.head || document.documentElement).appendChild(hideStyle);

  function sha256(str) {
    var buf = new TextEncoder().encode(str);
    return crypto.subtle.digest("SHA-256", buf).then(function (d) {
      return Array.prototype.map
        .call(new Uint8Array(d), function (b) { return ("0" + b.toString(16)).slice(-2); })
        .join("");
    });
  }

  function build() {
    var g = document.createElement("div");
    g.id = "dr-gate";
    g.setAttribute("style",
      "position:fixed;inset:0;z-index:9999;background:#111;color:#fff;" +
      "display:flex;align-items:center;justify-content:center;" +
      "font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif");
    g.innerHTML =
      '<canvas id="dr-particles" style="position:absolute;inset:0;width:100%;height:100%;display:block;z-index:0"></canvas>' +
      '<form id="dr-form" style="position:relative;z-index:1;width:320px;max-width:86vw;text-align:left">' +
      '<div style="display:flex;align-items:center;gap:10px;margin-bottom:22px">' +
        '<img src="assets/logos/svg/iam-favicon-umbrella.svg" alt="" width="40" height="40" style="display:block"/>' +
        '<span style="font-size:26px;font-weight:800;letter-spacing:-.03em;line-height:1">IAM</span>' +
      '</div>' +
      '<div style="font-family:\'JetBrains Mono\',ui-monospace,SFMono-Regular,monospace;font-size:10.5px;text-transform:uppercase;letter-spacing:.14em;font-weight:500;color:#9DB4D6;margin-bottom:10px">Confidential · Data Room</div>' +
      '<div style="font-size:22px;font-weight:800;letter-spacing:-.025em;line-height:1.25;margin-bottom:18px">Intelligent Asset Lifecycle Orchestration</div>' +
      '<input id="dr-pw" type="password" autocomplete="off" placeholder="Access code" ' +
      'style="width:100%;padding:11px 12px;font:inherit;font-size:15px;border:1px solid #4A515C;border-radius:8px;background:#1b1b1b;color:#fff;outline:none;margin-bottom:10px"/>' +
      '<button type="submit" style="width:100%;padding:11px 12px;font:inherit;font-size:14px;font-weight:700;background:#fff;color:#111;border:none;border-radius:8px;cursor:pointer">Enter</button>' +
      '<div id="dr-err" style="color:#e07a7a;font-size:12.5px;margin-top:10px;min-height:16px"></div>' +
      '</form>';
    document.body.appendChild(g);

    // Animated particle-drift background (degrades gracefully if unavailable).
    var stopParticles = function () {};
    if (window.ParticleDrift && window.ParticleDrift.mount) {
      stopParticles = window.ParticleDrift.mount(g.querySelector("#dr-particles"), {
        base: "#ffffff", accent: "#9db4d6", density: 130, dotSize: 2.2,
        speed: 32, direction: 25, hover: 70, linkDistance: 130, linkThickness: 1.1, restAlpha: 0.38
      });
    }

    var pw = g.querySelector("#dr-pw");
    var err = g.querySelector("#dr-err");
    pw.focus();
    g.querySelector("#dr-form").addEventListener("submit", function (e) {
      e.preventDefault();
      sha256(pw.value).then(function (h) {
        if (h === HASH) {
          sessionStorage.setItem(KEY, "1");
          var s = document.getElementById("dr-gate-hide");
          if (s) s.remove();
          stopParticles();
          g.remove();
        } else {
          err.textContent = "Incorrect code.";
          pw.value = "";
          pw.focus();
        }
      });
    });
  }

  if (document.body) build();
  else document.addEventListener("DOMContentLoaded", build);
})();
