document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");

    const successMessage = document.getElementById("success-message");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let isValid = true;

        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        successMessage.textContent = "";

        nameInput.style.borderColor = "#00c6ff";
        emailInput.style.borderColor = "#00c6ff";
        messageInput.style.borderColor = "#00c6ff";

        if (nameInput.value.trim() === "") {
            nameError.textContent = "Nama tidak boleh kosong.";
            nameInput.style.borderColor = "red";
            isValid = false;
        }

        if (emailInput.value.trim() === "") {
            emailError.textContent = "Email tidak boleh kosong.";
            emailInput.style.borderColor = "red";
            isValid = false;
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                emailError.textContent = "Format email tidak valid.";
                emailInput.style.borderColor = "red";
                isValid = false;
            }
        }

        if (messageInput.value.trim() === "") {
            messageError.textContent = "Pesan tidak boleh kosong.";
            messageInput.style.borderColor = "red";
            isValid = false;
        }

        if (isValid) {
            successMessage.textContent = "Pesan berhasil dikirim!";

            form.reset();
        }
    });
});
