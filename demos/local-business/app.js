(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");

  if (toggle && nav) {
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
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
        other.querySelector("button span:last-child").textContent = "+";
      });

      if (!open) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        button.querySelector("span:last-child").textContent = "–";
      }
    });
  });

  var form = document.querySelector("#quote-form");
  var confirmBox = document.querySelector("#quote-confirm");
  if (!form || !confirmBox) return;

  function setError(id, message) {
    var field = document.querySelector("#" + id);
    var error = document.querySelector("#" + id + "-error");
    if (error) error.textContent = message || "";
    if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validPhone(value) {
    var digits = value.replace(/\D/g, "");
    return digits.length >= 10;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    var email = form.email.value.trim();
    var service = form.service.value;
    var message = form.message.value.trim();
    var ok = true;

    setError("name", "");
    setError("phone", "");
    setError("email", "");
    setError("service", "");
    setError("message", "");

    if (name.length < 2) {
      setError("name", "Please enter your name.");
      ok = false;
    }
    if (!validPhone(phone)) {
      setError("phone", "Please enter a phone number with at least 10 digits.");
      ok = false;
    }
    if (!validEmail(email)) {
      setError("email", "Please enter a valid email address.");
      ok = false;
    }
    if (!service) {
      setError("service", "Please choose a service.");
      ok = false;
    }
    if (message.length < 10) {
      setError("message", "Please add a short note about the job.");
      ok = false;
    }

    var status = document.querySelector("#form-status");
    if (!ok) {
      status.textContent = "Please fix the highlighted fields.";
      return;
    }

    form.hidden = true;
    confirmBox.classList.add("is-visible");
    confirmBox.querySelector("[data-confirm-name]").textContent = name;
    confirmBox.querySelector("[data-confirm-service]").textContent = service;
    confirmBox.focus();
  });

  var reset = document.querySelector("#quote-reset");
  if (reset) {
    reset.addEventListener("click", function () {
      form.reset();
      form.hidden = false;
      confirmBox.classList.remove("is-visible");
      document.querySelector("#form-status").textContent = "";
      form.name.focus();
    });
  }
})();
