(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".faq-item button").forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".faq-item");
      var open = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector("button").setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  var backdrop = document.querySelector("#checkout-modal");
  var dialog = document.querySelector("#checkout-dialog");
  var openers = document.querySelectorAll("[data-open-checkout]");
  var closeBtn = document.querySelector("#close-checkout");
  var steps = {
    order: document.querySelector("#step-order"),
    upsell: document.querySelector("#step-upsell"),
    done: document.querySelector("#step-done")
  };
  var lastFocus = null;
  var includeUpsell = false;

  function showStep(name) {
    Object.keys(steps).forEach(function (key) {
      steps[key].hidden = key !== name;
    });
    var heading = steps[name].querySelector("h2");
    if (heading) heading.focus();
  }

  function openModal() {
    lastFocus = document.activeElement;
    includeUpsell = false;
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    showStep("order");
  }

  function closeModal() {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  openers.forEach(function (button) {
    button.addEventListener("click", openModal);
  });

  closeBtn.addEventListener("click", closeModal);

  backdrop.addEventListener("click", function (event) {
    if (event.target === backdrop) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (!backdrop.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    var focusable = dialog.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
    var visible = Array.prototype.filter.call(focusable, function (el) {
      return !el.closest("[hidden]") && el.offsetParent !== null;
    });
    if (!visible.length) return;
    var first = visible[0];
    var last = visible[visible.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.querySelector("#continue-to-upsell").addEventListener("click", function () {
    showStep("upsell");
  });

  document.querySelector("#accept-upsell").addEventListener("click", function () {
    includeUpsell = true;
    finish();
  });

  document.querySelector("#skip-upsell").addEventListener("click", function () {
    includeUpsell = false;
    finish();
  });

  function finish() {
    var summary = document.querySelector("#done-summary");
    summary.textContent = includeUpsell
      ? "Sample order: Plain-English AI Starter Kit plus the optional Weekly Review Checklist. No payment was taken."
      : "Sample order: Plain-English AI Starter Kit only. No payment was taken.";
    showStep("done");
  }

  document.querySelector("#done-close").addEventListener("click", closeModal);
})();
