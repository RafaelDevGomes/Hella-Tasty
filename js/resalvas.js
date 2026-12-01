document.querySelector(".cards-grid").addEventListener("click", (event) => {
    const button = event.target.closest(".card-action");
    if (!button) {
        return;
    }

    if (button.dataset.action === "remove") {
        button.closest(".card").remove();
        return;
    }

    if (button.dataset.action === "favorite") {
        const isFavorite = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", String(!isFavorite));
    }
});
