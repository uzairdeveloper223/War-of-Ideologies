/* War of Ideologies — public site behaviour.
   No dependencies. Everything degrades gracefully when JavaScript is unavailable:
   navigation links, the gallery images and the release page links all still work. */

(function () {
  "use strict";

  var GITHUB_OWNER = "uzairdeveloper223";
  var GITHUB_REPO = "War-of-Ideologies";
  var RELEASES_URL = "https://github.com/" + GITHUB_OWNER + "/" + GITHUB_REPO + "/releases";
  var LATEST_RELEASE_URL = RELEASES_URL + "/latest";
  var MANIFEST_URL = LATEST_RELEASE_URL + "/download/latest.json";

  // ------------------------------------------------------------- mobile nav

  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) {
      return;
    }

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) {
        return;
      }
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        setOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        setOpen(false);
      }
    });
  }

  // -------------------------------------------------------------- lightbox

  function initLightbox() {
    var dialog = document.getElementById("lightbox");
    var image = document.getElementById("lightbox-image");
    var caption = document.getElementById("lightbox-caption");
    var counter = document.getElementById("lightbox-count");
    var closeButton = document.getElementById("lightbox-close");
    var prevButton = document.getElementById("lightbox-prev");
    var nextButton = document.getElementById("lightbox-next");
    var shots = Array.prototype.slice.call(document.querySelectorAll("button.shot"));

    if (!dialog || !image || !shots.length || typeof dialog.showModal !== "function") {
      return;
    }

    var current = 0;
    var lastTrigger = null;

    function render(index) {
      var total = shots.length;
      current = (index + total) % total;
      var trigger = shots[current];
      var source = trigger.getAttribute("data-shot");
      var thumb = trigger.querySelector("img");
      image.src = source;
      image.alt = thumb ? thumb.alt : "";
      caption.textContent = trigger.getAttribute("data-caption") || (thumb ? thumb.alt : "");
      counter.textContent =
        String(current + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
      // Warm the neighbours so the next plate appears instantly.
      [current - 1, current + 1].forEach(function (offset) {
        var neighbour = shots[(offset + total) % total];
        var src = neighbour && neighbour.getAttribute("data-shot");
        if (src) {
          var preload = new Image();
          preload.src = src;
        }
      });
    }

    function open(trigger) {
      lastTrigger = trigger;
      render(shots.indexOf(trigger));
      dialog.showModal();
      document.documentElement.classList.add("lightbox-open");
    }

    function close() {
      if (dialog.open) {
        dialog.close();
      }
    }

    shots.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        open(trigger);
      });
    });

    closeButton.addEventListener("click", close);
    prevButton.addEventListener("click", function () {
      render(current - 1);
    });
    nextButton.addEventListener("click", function () {
      render(current + 1);
    });

    // Clicking the dimmed backdrop (the dialog element itself, outside the inner panel) closes.
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        close();
      }
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        render(current - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        render(current + 1);
      }
    });

    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("lightbox-open");
      if (lastTrigger) {
        lastTrigger.focus();
      }
    });
  }

  // --------------------------------------------------------- release data

  function formatSize(bytes) {
    if (!bytes || bytes <= 0) {
      return "";
    }
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function applyManifest(manifest) {
    if (!manifest || typeof manifest.version !== "string" || !manifest.version) {
      return;
    }

    var version = manifest.version;
    document.querySelectorAll("[data-release-version]").forEach(function (node) {
      node.textContent = version;
    });

    var notesNode = document.querySelector("[data-release-notes]");
    if (notesNode && typeof manifest.notes === "string" && manifest.notes.trim()) {
      notesNode.textContent = manifest.notes.trim();
    }

    var page = typeof manifest.page === "string" && manifest.page ? manifest.page : LATEST_RELEASE_URL;
    document.querySelectorAll("[data-release-link]").forEach(function (node) {
      node.href = page;
    });

    var downloads =
      manifest.downloads && typeof manifest.downloads === "object" ? manifest.downloads : {};

    document.querySelectorAll("[data-download]").forEach(function (card) {
      var key = card.getAttribute("data-download");
      var entry = downloads[key];
      var url = entry && typeof entry === "object" ? entry.url : typeof entry === "string" ? entry : "";
      var oldMeta = card.querySelector(".dl-meta");
      if (oldMeta) {
        oldMeta.remove();
      }

      if (url) {
        card.href = url;
        card.classList.remove("is-unavailable");
        card.removeAttribute("aria-disabled");
        card.title = "Download War of Ideologies " + version;
        var size = entry && typeof entry === "object" ? formatSize(entry.size) : "";
        if (size) {
          var meta = document.createElement("span");
          meta.className = "dl-meta";
          meta.textContent =
            "v" + version + "  \u00b7  " + size + (entry.sha256 ? "  \u00b7  SHA-256 " + String(entry.sha256).slice(0, 12) + "\u2026" : "");
          card.appendChild(meta);
        }
      } else {
        card.href = page;
        card.classList.add("is-unavailable");
        card.title = "Not listed in the newest manifest \u2014 check the Releases page.";
      }
    });

    var checksums = document.querySelector("[data-checksums]");
    if (checksums) {
      checksums.href = page.replace(/\/tag\/[^/]+\/?$/, "/latest/download/SHA256SUMS.txt");
    }
  }

  function initRelease() {
    if (typeof window.fetch !== "function") {
      return;
    }

    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = controller
      ? window.setTimeout(function () {
          controller.abort();
        }, 8000)
      : null;

    window
      .fetch(MANIFEST_URL, {
        cache: "no-store",
        signal: controller ? controller.signal : undefined,
      })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("manifest HTTP " + response.status);
        }
        return response.json();
      })
      .then(applyManifest)
      .catch(function () {
        // Offline or rate-limited: the static links already point at the Releases page.
      })
      .finally(function () {
        if (timer) {
          window.clearTimeout(timer);
        }
      });
  }

  // ------------------------------------------------------------------ boot

  function boot() {
    initNav();
    initLightbox();
    initRelease();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
