document.addEventListener("DOMContentLoaded", () => {
  // 1. Project category filtering (DOM manipulation)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedCategory = button.getAttribute("data-filter");

        filterButtons.forEach((btn) => {
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        projectCards.forEach((card) => {
          const cardCategory = card.getAttribute("data-category");
          const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
          card.hidden = !shouldShow;
        });
      });
    });
  }

  // 2. Contact form validation
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const formStatus = document.getElementById("form-status");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function validateField(input, errorEl, checkFn, message) {
      const valid = checkFn(input.value.trim());
      if (!valid) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
        return false;
      }
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
      return true;
    }

    nameInput.addEventListener("blur", () => {
      validateField(nameInput, nameError, (val) => val.length >= 2, "Please enter your name (at least 2 characters).");
    });

    emailInput.addEventListener("blur", () => {
      validateField(emailInput, emailError, (val) => emailPattern.test(val), "Please enter a valid email address.");
    });

    messageInput.addEventListener("blur", () => {
      validateField(messageInput, messageError, (val) => val.length >= 10, "Please enter a message (at least 10 characters).");
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "";

      const isNameValid = validateField(
        nameInput,
        nameError,
        (val) => val.length >= 2,
        "Please enter your name (at least 2 characters)."
      );
      const isEmailValid = validateField(
        emailInput,
        emailError,
        (val) => emailPattern.test(val),
        "Please enter a valid email address."
      );
      const isMessageValid = validateField(
        messageInput,
        messageError,
        (val) => val.length >= 10,
        "Please enter a message (at least 10 characters)."
      );

      if (!isNameValid) {
        nameInput.focus();
        return;
      }
      if (!isEmailValid) {
        emailInput.focus();
        return;
      }
      if (!isMessageValid) {
        messageInput.focus();
        return;
      }

      formStatus.textContent = "Message sent! Thanks for reaching out.";
      contactForm.reset();
    });
  }
});
