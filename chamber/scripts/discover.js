import { places } from "../data/places.mjs";

const grid = document.querySelector(".discover-grid");
const now = Date.now();
const lastVisit = Number(localStorage.getItem("discoverLastVisit"));
const millisecondsPerDay = 24 * 60 * 60 * 1000;
const daysSinceVisit = Math.floor((now - lastVisit) / millisecondsPerDay);

const visitMessage = document.createElement("p");

if (!lastVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else if (daysSinceVisit < 1) {
    visitMessage.textContent = "Back so soon! Awesome!";
} else {
    const dayLabel = daysSinceVisit === 1 ? "day" : "days";
    visitMessage.textContent = `You last visited ${daysSinceVisit} ${dayLabel} ago.`;
}

grid.closest("section").before(visitMessage);
localStorage.setItem("discoverLastVisit", String(now));

for (const place of places) {
    const card = document.createElement("article");
    card.classList.add(`place-${place.id}`);

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.alt;
    image.loading = "lazy";
    figure.append(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const learnMore = document.createElement("button");
    learnMore.type = "button";
    learnMore.textContent = "Learn More";
    learnMore.setAttribute("aria-label", `Learn more about ${place.name} on Google Maps`);

    learnMore.addEventListener("click", () => {
        const query = encodeURIComponent(`${place.name}, ${place.address}`);
        window.location.assign(`https://www.google.com/maps/search/?api=1&query=${query}`);
    });

    card.append(title, figure, address, description, learnMore);
    grid.append(card);
}