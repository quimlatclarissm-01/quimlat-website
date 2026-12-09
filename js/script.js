function setupForm(formId, messageId, successText) {
  const form = document.getElementById(formId);
  const message = document.getElementById(messageId);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        if (response.ok) {
          message.textContent = successText;
          form.reset();
        } else {
          message.textContent = "Something went wrong. Please try again.";
        }
      })
      .catch(function () {
        message.textContent = "Something went wrong. Please try again or call us at 0946-911-3847.";
      });
  });
}

setupForm("reservation-form", "form-message", "Thank you! We received your request and will confirm your booking.");
setupForm("contact-form", "contact-message", "Thank you! We received your message and will get back to you soon.");