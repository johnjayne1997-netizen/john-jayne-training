/* Casual preview gate — client-side only (not real security).
   Passphrase is case-sensitive: Mocha
   Unlock is stored in sessionStorage for the browser tab. */
(function () {
  var STORAGE_KEY = "jjt_unlocked";
  var PASSPHRASE = "Mocha";

  function isUnlocked() {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch (err) {
      return false;
    }
  }

  function setUnlocked() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (err) {
      /* private mode / blocked storage — still unlock this view */
    }
    document.documentElement.classList.remove("is-gated");
    var existing = document.getElementById("site-gate");
    if (existing) existing.remove();
  }

  if (isUnlocked()) {
    document.documentElement.classList.remove("is-gated");
    return;
  }

  document.documentElement.classList.add("is-gated");

  var gate = document.createElement("div");
  gate.id = "site-gate";
  gate.setAttribute("role", "dialog");
  gate.setAttribute("aria-modal", "true");
  gate.setAttribute("aria-labelledby", "site-gate-title");
  gate.innerHTML =
    '<form class="site-gate-panel" novalidate>' +
    '<p class="site-gate-brand">John Jayne <span>Training</span></p>' +
    '<h1 id="site-gate-title" class="site-gate-title">Enter passphrase</h1>' +
    '<p class="site-gate-note">Private preview. Case-sensitive.</p>' +
    '<label class="site-gate-label" for="site-gate-input">Passphrase</label>' +
    '<input id="site-gate-input" class="site-gate-input" type="password" name="passphrase" autocomplete="current-password" required />' +
    '<p class="site-gate-error" hidden>That passphrase is incorrect.</p>' +
    '<button class="btn btn-primary site-gate-submit" type="submit">Unlock</button>' +
    "</form>";

  function mount() {
    if (!document.body) return;
    if (!document.getElementById("site-gate")) {
      document.body.insertBefore(gate, document.body.firstChild);
    }
    var input = document.getElementById("site-gate-input");
    if (input) input.focus();
  }

  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);

  gate.addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.getElementById("site-gate-input");
    var error = gate.querySelector(".site-gate-error");
    var value = input ? input.value : "";
    if (value === PASSPHRASE) {
      setUnlocked();
      return;
    }
    if (error) error.hidden = false;
    if (input) {
      input.value = "";
      input.focus();
    }
  });
})();

(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var checkout = (window.JJT_CONFIG && window.JJT_CONFIG.checkout) || {};
  document.querySelectorAll("[data-checkout]").forEach(function (btn) {
    var url = checkout[btn.getAttribute("data-checkout")];
    if (url && /^https:\/\//.test(url)) {
      btn.href = url;
      btn.rel = "noopener";
      return;
    }
    btn.classList.add("btn-disabled");
    btn.setAttribute("aria-disabled", "true");
    btn.setAttribute("tabindex", "-1");
    btn.removeAttribute("href");
    var pending = btn.getAttribute("data-pending-label");
    if (pending) btn.textContent = pending;
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-in");
    });
  }
})();
