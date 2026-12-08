const form = document.getElementById("reservation-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" }
  })
    .then(function (response) {
      if (response.ok) {
        message.textContent = "Thank you! We received your request and will confirm your booking.";
        form.reset();
      } else {
        message.textContent = "Something went wrong. Please try again.";
      }
    })
    .catch(function () {
      message.textContent = "Something went wrong. Please try again or call us at 0946-911-3847.";
    });
});