// Animation au scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Formulaire vers WhatsApp
document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const service = document.getElementById("service").value;
    const details = document.getElementById("details").value;

    const message = `Bonjour Rayane Digital,%0A%0A` +
                    `Nom: ${name}%0A` +
                    `Service: ${service}%0A` +
                    `Détails: ${details}`;

    const whatsappURL = `https://wa.me/22969394965?text=${message}`;

    window.open(whatsappURL, "_blank");
});