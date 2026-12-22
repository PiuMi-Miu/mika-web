
let selectedCategory = "all";

function filterPreset(category) {
    selectedCategory = category;
    updatePresets();

    document.querySelectorAll(".categories button")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.textContent.trim().toLowerCase().replaceAll(" ", "-") === category
                || (category === "all" && button.textContent.trim() === "All")
            );
        });
}

function updatePresets() {
    const keyword = document
        .getElementById("search")
        .value.toLowerCase();

    document.querySelectorAll(".preset-card").forEach(card => {
        const title = card.querySelector("h3")
            .textContent.toLowerCase();

        const categoryMatch =
            selectedCategory === "all" ||
            card.dataset.category === selectedCategory;

        const searchMatch = title.includes(keyword);

        card.style.display =
            categoryMatch && searchMatch ? "" : "none";
    });
}

document.getElementById("search")
    .addEventListener("input", updatePresets);
