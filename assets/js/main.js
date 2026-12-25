// Small enhancements only: the page works without this file.
(function () {
  "use strict";

  var root = document.documentElement;
  window.__portfolioReady = true;

  // Theme toggle. The saved choice is applied early by the inline script in <head>.
  var toggle = document.querySelector("[data-theme-toggle]");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.dataset.theme || (darkQuery.matches ? "dark" : "light");
  }

  function syncToggle() {
    if (!toggle) return;
    var dark = currentTheme() === "dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* storage blocked: the choice lasts for this visit only */
      }
      syncToggle();
    });
    darkQuery.addEventListener("change", syncToggle);
    syncToggle();
  }

  // Header border once the page scrolls.
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Project filters.
  var filters = document.querySelectorAll("[data-filter]");
  var projects = document.querySelectorAll("[data-tags]");
  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var wanted = button.dataset.filter;
      filters.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
      projects.forEach(function (project) {
        var tags = project.dataset.tags.split(" ");
        project.hidden = wanted !== "all" && tags.indexOf(wanted) === -1;
      });
    });
  });

  // Copy email.
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var label = button.querySelector("[data-copy-label]");
    var original = label ? label.textContent : "";
    button.addEventListener("click", function () {
      var text = button.dataset.copy;
      var done = function (message) {
        if (!label) return;
        label.textContent = message;
        window.setTimeout(function () {
          label.textContent = original;
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            done("Copied");
          },
          function () {
            done(text);
          }
        );
      } else {
        done(text);
      }
    });
  });

  // Reveal sections as they scroll into view.
  var revealables = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealables.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealables.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Footer year.
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
