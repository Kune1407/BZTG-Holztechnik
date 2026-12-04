
// =========================
// BZTG HOLZTECHNIK
// JAVASCRIPT
// =========================


// Jahr im Footer automatisch aktualisieren

document.addEventListener("DOMContentLoaded", function () {
    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });
});


// Kontaktformular überprüfen

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = contactForm.querySelector("#name");
            const email = contactForm.querySelector("#email");
            const message = contactForm.querySelector("#message");

            if (!name || !email || !message) {
                alert("Das Formular ist noch nicht vollständig eingerichtet.");
                return;
            }

            if (
                name.value.trim() === "" ||
                email.value.trim() === "" ||
                message.value.trim() === ""
            ) {
                alert("Bitte fülle alle Felder aus.");
                return;
            }

            alert("Vielen Dank! Das Formular wurde überprüft.");

            contactForm.reset();
        });
    }
});


// Zurück-nach-oben-Button

document.addEventListener("DOMContentLoaded", function () {
    const topButton = document.querySelector("#back-to-top");

    if (topButton) {
        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
