document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const nomInput = document.getElementById("nom");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const feedback = document.getElementById("form-feedback");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const nom = nomInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        // Vérification que tous les champs sont remplis
        if (nom === "" || email === "" || message === "") {
            feedback.textContent = "Erreur : veuillez remplir tous les champs (nom, email et message).";
            feedback.className = "feedback error";
            return;
        }

        // Validation réussie
        feedback.textContent = `Merci ${nom}, votre message a bien été envoyé !`;
        feedback.className = "feedback success";
        form.reset();
    });
});