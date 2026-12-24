document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const successBox = form.querySelector(".form-success");
  const failBox = form.querySelector(".form-fail");
  const submitButton = form.querySelector(".cta-button");

  if (typeof emailjs !== "undefined") emailjs.init("_-4pSAPwOWsQntUCq");

  const rules = {
    name: (v) => (v ? "" : "Vyplňte prosím jméno."),
    email: (v) => {
      if (!v) return "Vyplňte prosím e-mail.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? ""
        : "E-mail nemá správný tvar, zkontrolujte ho.";
    },
    message: (v) => (v ? "" : "Napište prosím pár slov o projektu."),
  };

  function validate(name) {
    const field = form.elements[name];
    const error = document.getElementById(`error-${name}`);
    const text = rules[name](field.value.trim());

    error.textContent = text;
    if (text) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
    return !text;
  }

  // Chyba zmizí hned, jak ji návštěvník opraví
  Object.keys(rules).forEach((name) => {
    form.elements[name].addEventListener("input", () => {
      if (form.elements[name].hasAttribute("aria-invalid")) validate(name);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (form.elements.kontrola.value) return; // honeypot

    successBox.classList.remove("is-visible");
    failBox.classList.remove("is-visible");

    const invalid = Object.keys(rules).filter((name) => !validate(name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }

    const label = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = "Odesílám…";

    const done = () => {
      submitButton.disabled = false;
      submitButton.textContent = label;
    };

    if (typeof emailjs === "undefined") {
      failBox.classList.add("is-visible");
      done();
      return;
    }

    emailjs.sendForm("service_hbfgbyg", "template_kvor0ii", form).then(
      () => {
        form.reset();
        successBox.classList.add("is-visible");
        done();
      },
      () => {
        failBox.classList.add("is-visible");
        done();
      },
    );
  });
});
