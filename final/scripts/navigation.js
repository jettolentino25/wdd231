const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#main-nav");

menuButton.hidden = false;
navigation.hidden = true;

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.hidden = isOpen;
});