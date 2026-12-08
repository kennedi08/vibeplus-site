// ============================================================
//  PASTE YOUR GOOGLE FORM LINK HERE (the only thing to edit)
//  Use the full link from the form's Send > link button, like:
//  https://docs.google.com/forms/d/e/XXXXXXXX/viewform
// ============================================================
const WAITLIST_URL = "https://docs.google.com/forms/d/e/1FAIpQLScp1Dz113lspDtPVITI_bJBFZ-HIb-dq_JuNxpv_rREiGB0KQ/viewform?usp=header";

(function () {
  const ready = WAITLIST_URL.startsWith("http");

  // Google Forms show a clean, embeddable version with ?embedded=true
  function embedUrl(url) {
    if (url.includes("docs.google.com/forms")) {
      return url + (url.includes("?") ? "&" : "?") + "embedded=true";
    }
    return url;
  }

  const dialog = document.getElementById("waitlist");
  const frame = document.getElementById("waitlist-frame");
  const newTab = document.getElementById("waitlist-newtab");

  document.querySelectorAll("[data-waitlist]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!ready) {
        alert("The waitlist link hasn't been added yet.");
        return;
      }
      // Short forms.gle links can't load inside a pop-up, so open those in a new tab
      if (!WAITLIST_URL.includes("docs.google.com/forms") || !dialog.showModal) {
        window.open(WAITLIST_URL, "_blank", "noopener");
        return;
      }
      if (!frame.src) frame.src = embedUrl(WAITLIST_URL);
      newTab.href = WAITLIST_URL;
      dialog.showModal();
    });
  });

  if (dialog) {
    dialog.querySelector("[data-close]").addEventListener("click", function () {
      dialog.close();
    });
    // Close when tapping the dark area outside the pop-up
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  // Copy email button
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const text = btn.getAttribute("data-copy");
      const done = function () {
        const label = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = label; }, 1800);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt("Copy this email:", text); });
      } else {
        window.prompt("Copy this email:", text);
      }
    });
  });

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
