(function () {
  const navToggle = document.querySelector(".nav__toggle");
  const navLinks = document.querySelector(".nav__links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.matches("a, button")) {
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll("[data-scroll]").forEach((control) => {
    control.addEventListener("click", () => {
      const target = document.querySelector(control.dataset.scroll);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  document.querySelectorAll(".package-card").forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h3")?.textContent?.trim();
      const select = document.querySelector('select[name="package"]');
      if (title && select) {
        select.value = title;
      }
    });
  });

  const form = document.querySelector("#lead-form");
  const status = document.querySelector("#form-status");

  function setStatus(message, type) {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("is-error", "is-success");
    if (type) status.classList.add(type);
  }

  function getUTMs() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((key) => {
      if (params.has(key)) result[key] = params.get(key);
    });
    return result;
  }

  function validatePhone(value) {
    return value.replace(/[\s\-()+_]/g, "").length >= 10;
  }

  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const submit = form.querySelector('button[type="submit"]');
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const packageName = String(formData.get("package") || "").trim();
      const policy = form.querySelector('.policy input[type="checkbox"]');

      if (name.length < 2) {
        setStatus("Укажите ФИО.", "is-error");
        form.querySelector('input[name="name"]')?.focus();
        return;
      }

      if (!validatePhone(phone)) {
        setStatus("Укажите корректный телефон.", "is-error");
        form.querySelector('input[name="phone"]')?.focus();
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("Проверьте email.", "is-error");
        form.querySelector('input[name="email"]')?.focus();
        return;
      }

      if (policy && !policy.checked) {
        setStatus("Нужно согласие на обработку персональных данных.", "is-error");
        policy.focus();
        return;
      }

      const payload = {
        name,
        phone,
        email,
        message,
        package: packageName,
        context: "komplektacii-page",
        utm: getUTMs(),
        timestamp: new Date().toISOString()
      };

      try {
        if (submit) {
          submit.disabled = true;
          submit.textContent = "Отправка...";
        }
        setStatus("Отправляем заявку...", "");
        const response = await fetch("/send-lead.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          throw new Error("Server error");
        }

        setStatus("Заявка отправлена. Инженер свяжется с вами.", "is-success");
        form.reset();
      } catch (error) {
        setStatus("Не удалось отправить заявку. Позвоните по номеру 8 (800) 700-51-33.", "is-error");
      } finally {
        if (submit) {
          submit.disabled = false;
          submit.textContent = "Отправить заявку";
        }
      }
    });
  }
})();
