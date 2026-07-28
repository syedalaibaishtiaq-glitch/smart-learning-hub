const searchInput = document.getElementById("searchInput");
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".course-card");
const noResults = document.getElementById("noResults");

let activeCategory = "all";

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const category = card.dataset.category;

    const matchesSearch = title.includes(searchTerm);
    const matchesCategory = activeCategory === "all" || category === activeCategory;

    const shouldShow = matchesSearch && matchesCategory;
    card.style.display = shouldShow ? "block" : "none";

    if (shouldShow) visibleCount++;
  });

  noResults.style.display = visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", applyFilters);

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.category;
    applyFilters();
  });
});

const modalOverlay = document.getElementById("modalOverlay");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalPoints = document.getElementById("modalPoints");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn));
});

function openModal(btn) {
  modalTitle.textContent = btn.dataset.title;
  modalMeta.textContent = `${btn.dataset.level} · ${btn.dataset.duration}`;

  const points = btn.dataset.points.split("|");
  modalPoints.innerHTML = points.map((point) => `<li>${point}</li>`).join("");

  modalOverlay.classList.add("open");
  modalClose.focus(); // moves keyboard focus into the dialog
}

function closeModal() {
  modalOverlay.classList.remove("open");
}

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal(); // only closes on backdrop click, not inside the card
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});