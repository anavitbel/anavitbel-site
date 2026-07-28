(function () {
  const modal = document.getElementById("signup-modal");
  const formPanel = document.getElementById("form-panel");
  const successPanel = document.getElementById("success-panel");
  const form = document.getElementById("signup-form");
  const submitBtn = form && form.querySelector('[type="submit"]');

  if (!modal || !form) return;

  let lastFocusedElement = null;

  function openModal() {
    lastFocusedElement = document.activeElement;
    modal.classList.remove("is-closing");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    formPanel.classList.remove("is-hidden");
    successPanel.classList.add("is-hidden");
    form.reset();
    clearErrors();
    setSubmitting(false);

    const firstInput = form.querySelector("input");
    if (firstInput) {
      setTimeout(function () { firstInput.focus(); }, 100);
    }
  }

  function closeModal() {
    if (!modal.classList.contains("is-open") || modal.classList.contains("is-closing")) {
      return;
    }

    modal.classList.add("is-closing");
    modal.setAttribute("aria-hidden", "true");

    window.setTimeout(function () {
      modal.classList.remove("is-open", "is-closing");
      document.body.classList.remove("modal-open");

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }, 420);
  }

  function setSubmitting(isSubmitting) {
    if (!submitBtn) return;
    submitBtn.disabled = isSubmitting;
    submitBtn.textContent = isSubmitting ? "Отправка…" : "Отправить заявку";
  }

  function clearErrors() {
    form.querySelectorAll(".form-error").forEach(function (el) {
      el.textContent = "";
    });
    form.querySelectorAll(".form-input.is-invalid, .radio-card.is-invalid").forEach(function (el) {
      el.classList.remove("is-invalid");
    });
  }

  function setError(name, message) {
    const errorEl = form.querySelector('[data-error-for="' + name + '"]');
    if (errorEl) errorEl.textContent = message;

    if (name === "role" || name === "slot") {
      const group = form.querySelector('[name="' + name + '"]');
      if (group) {
        group.closest(".radio-group").querySelectorAll(".radio-card").forEach(function (card) {
          card.classList.add("is-invalid");
        });
      }
    } else {
      const input = form.querySelector('[name="' + name + '"]');
      if (input) input.classList.add("is-invalid");
    }
  }

  function validatePhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length === 11 && digits.charAt(0) === "7";
  }

  function normalizePhoneDigits(value) {
    let digits = value.replace(/\D/g, "");

    if (!digits.length) return "7";

    if (digits.charAt(0) === "8") {
      digits = "7" + digits.slice(1);
    } else if (digits.charAt(0) !== "7") {
      digits = "7" + digits;
    }

    return digits.slice(0, 11);
  }

  function formatPhone(digits) {
    if (digits === "7") return "+7 (";

    const area = digits.slice(1, 4);
    const mid = digits.slice(4, 7);
    const part1 = digits.slice(7, 9);
    const part2 = digits.slice(9, 11);

    let formatted = "+7";

    if (area.length) {
      formatted += " (" + area;
      if (area.length === 3) formatted += ")";
    }

    if (mid.length) {
      formatted += (area.length === 3 ? " " : "") + mid;
    }

    if (part1.length) {
      formatted += (mid.length === 3 ? " - " : "") + part1;
    }

    if (part2.length) {
      formatted += (part1.length === 2 ? " - " : "") + part2;
    }

    return formatted;
  }

  function isPhoneEmpty(value) {
    const digits = value.replace(/\D/g, "");
    return !digits.length || digits === "7";
  }

  function initPhoneMask() {
    const phoneInput = form.querySelector('[name="phone"]');
    if (!phoneInput) return;

    function applyMask() {
      const digits = normalizePhoneDigits(phoneInput.value);
      phoneInput.value = formatPhone(digits);
    }

    phoneInput.addEventListener("focus", function () {
      if (isPhoneEmpty(phoneInput.value)) {
        phoneInput.value = "+7 (";
      }
    });

    phoneInput.addEventListener("blur", function () {
      if (isPhoneEmpty(phoneInput.value)) {
        phoneInput.value = "";
      }
    });

    phoneInput.addEventListener("input", function () {
      applyMask();
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key !== "Backspace" || phoneInput.selectionStart !== phoneInput.selectionEnd) return;

      const pos = phoneInput.selectionStart;
      const charBefore = phoneInput.value.charAt(pos - 1);

      if (pos > 0 && /[\s()-]/.test(charBefore)) {
        e.preventDefault();
        phoneInput.value = phoneInput.value.slice(0, pos - 1) + phoneInput.value.slice(pos);
        applyMask();
      }
    });
  }

  function validateForm() {
    clearErrors();
    let valid = true;

    const role = form.querySelector('[name="role"]:checked');
    const name = form.querySelector('[name="name"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const slot = form.querySelector('[name="slot"]:checked');

    if (!role) {
      setError("role", "Выберите, кто вы");
      valid = false;
    }

    if (!name) {
      setError("name", "Введите имя");
      valid = false;
    } else if (name.length < 2) {
      setError("name", "Имя слишком короткое");
      valid = false;
    }

    if (!phone) {
      setError("phone", "Введите номер телефона");
      valid = false;
    } else if (!validatePhone(phone)) {
      setError("phone", "Введите корректный номер телефона");
      valid = false;
    }

    if (!slot) {
      setError("slot", "Выберите удобный слот");
      valid = false;
    }

    return valid;
  }

  function showSuccess() {
    formPanel.classList.add("is-hidden");
    successPanel.classList.remove("is-hidden");
    successPanel.querySelector(".js-close-modal").focus();
  }

  initPhoneMask();

  document.querySelectorAll(".js-open-form").forEach(function (btn) {
    btn.addEventListener("click", openModal);
  });

  document.querySelectorAll(".js-close-modal").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        if (!response.ok) throw new Error("submit failed");
        showSuccess();
      })
      .catch(function () {
        form.submit();
      })
      .finally(function () {
        setSubmitting(false);
      });
  });

  form.querySelectorAll("input").forEach(function (input) {
    input.addEventListener("change", function () {
      const name = input.name;
      const errorEl = form.querySelector('[data-error-for="' + name + '"]');
      if (errorEl) errorEl.textContent = "";
      if (input.type === "radio") {
        form.querySelectorAll('[name="' + name + '"]').forEach(function (radio) {
          radio.closest(".radio-card").classList.remove("is-invalid");
        });
      } else {
        input.classList.remove("is-invalid");
      }
    });
  });
})();
