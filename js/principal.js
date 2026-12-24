const filterButtons = document.querySelectorAll("[data-filter]");
const recipeCards = document.querySelectorAll("[data-category]");
const filterStatus = document.querySelector(".filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });

    recipeCards.forEach((card) => {
      const isVisible = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    filterStatus.textContent = `Mostrando ${visibleCount} ${visibleCount === 1 ? "receta" : "recetas"}.`;
  });
});
