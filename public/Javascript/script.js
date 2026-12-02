
document.addEventListener("DOMContentLoaded", function () {

    // Initialize Flatpickr only if it is available
    if (typeof flatpickr !== "undefined") {
        const datePicker = document.querySelector("#jsPickr");

        if (datePicker) {
            flatpickr("#jsPickr", {
                allowInput: true,
                monthSelectorType: "static"
            });
        }
    }

    // Select all forms requiring validation
    const forms = document.querySelectorAll(".needs-validation");

    forms.forEach(form => {

        form.addEventListener("submit", event => {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();

                // Focus on the first invalid field
                const firstInvalidElement = form.querySelector(":invalid");

                if (firstInvalidElement) {
                    firstInvalidElement.focus();
                }
            }

            form.classList.add("validate");

        });

    });

});

// Flash message close and auto-dismiss
const flashMessages = document.querySelectorAll(".flash-message");

flashMessages.forEach(message => {

    // Close using cross button
    const closeButton = message.querySelector(".close-flash");

    closeButton.addEventListener("click", () => {
        message.remove();
    });

    // Automatically remove after 4 seconds
    setTimeout(() => {
        message.remove();
    }, 3000);

});
