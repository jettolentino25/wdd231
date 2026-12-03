import { places } from "../data/places.mjs";

const grid = document.querySelector(".discover-grid");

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

    card.append(title, figure, address, description);
    grid.append(card);
}