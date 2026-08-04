// Select all destination cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        const place = card.querySelector("h3").textContent;
        alert("Welcome to " + place + "!");
    });
});