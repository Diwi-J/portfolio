// ============================================================
//  FORM VALIDATION
//  Real-time validation with blur triggers
//  Submit button enabled only when all fields pass
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact__form");
  const submitBtn = document.querySelector(".contact__form .btn");

  // Do nothing if we're not on the contact page
  if (!form || !submitBtn) return;

  const fields = {
    "full-name": {
      input: document.getElementById("full-name"),
      error: document.querySelector("#full-name + .form__error"),
      validate(val) {
        if (!val) return "Please enter your full name.";
        if (val.length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.querySelector("#email + .form__error"),
      validate(val) {
        if (!val) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))
          return "Please enter a valid email address.";
        return "";
      },
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.querySelector("#subject + .form__error"),
      validate(val) {
        if (!val) return "Please enter a subject.";
        if (val.length < 3) return "Subject must be at least 3 characters.";
        return "";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.querySelector("#message + .form__error"),
      validate(val) {
        if (!val) return "Please enter a message.";
        if (val.length < 20) return "Message must be at least 20 characters.";
        return "";
      },
    },
  };

  // --- Validate a single field and update its error span ---
  function validateField(key) {
    const field = fields[key];
    const val = field.input.value.trim();
    const errorMsg = field.validate(val);

    field.error.textContent = errorMsg;

    if (errorMsg) {
      field.input.style.borderColor = "#E57373";
    } else {
      field.input.style.borderColor = "#4CAF50";
    }

    return errorMsg === "";
  }

  // --- Check all fields and toggle submit button ---
  function updateSubmitState() {
    const allValid = Object.keys(fields).every((key) => {
      const val = fields[key].input.value.trim();
      return fields[key].validate(val) === "";
    });

    submitBtn.disabled = !allValid;
  }

  // --- Attach blur and input listeners to each field ---
  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;

    // Validate on blur (when user leaves the field)
    input.addEventListener("blur", () => {
      validateField(key);
      updateSubmitState();
    });

    // Re-validate on input (so errors clear as the user types)
    input.addEventListener("input", () => {
      validateField(key);
      updateSubmitState();
    });
  });

  // --- Handle submit ---
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Run validation on all fields before submitting
    const allValid = Object.keys(fields).every((key) => validateField(key));
    updateSubmitState();

    if (allValid) {
      submitBtn.textContent = "Message Sent!";
      submitBtn.disabled = true;
      form.reset();

      // Reset border colours after clearing the form
      Object.keys(fields).forEach((key) => {
        fields[key].input.style.borderColor = "";
        fields[key].error.textContent = "";
      });

      // Reset button text after 3 seconds
      setTimeout(() => {
        submitBtn.textContent = "Send Message";
        submitBtn.disabled = false;
      }, 3000);
    }
  });
});
