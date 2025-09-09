// === Save Recipe Buttons ===
document.querySelectorAll(".save-btn").forEach(button => {
  const recipe = button.dataset.recipe;
  const saved = JSON.parse(localStorage.getItem("savedRecipes")) || [];

  if (saved.includes(recipe)) {
    button.classList.add("saved");
    button.textContent = "SAVED";
  }

  button.addEventListener("click", () => {
    let saved = JSON.parse(localStorage.getItem("savedRecipes")) || [];
    if (saved.includes(recipe)) {
      saved = saved.filter(r => r !== recipe);
      button.classList.remove("saved");
      button.textContent = "SAVE";
    } else {
      saved.push(recipe);
      button.classList.add("saved");
      button.textContent = "SAVED";
    }
    localStorage.setItem("savedRecipes", JSON.stringify(saved));
  });
});

// === Collapsible Sections ===
document.querySelectorAll(".collapsible").forEach(btn => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    content.style.display = (content.style.display === "block") ? "none" : "block";
  });
});

// === Checklist State Persistence ===
document.querySelectorAll(".checklist").forEach((list, index) => {
  const checkboxes = list.querySelectorAll("input[type='checkbox']");
  const clearBtn = list.parentElement.querySelector(".clearChecklist");

  const pageKey = window.location.pathname.split("/").pop().replace(".html", "");
  const storageKey = `${pageKey}-checklist-${index}`;

  function loadChecklist() {
    const saved = JSON.parse(localStorage.getItem(storageKey)) || {};
    checkboxes.forEach(cb => {
      cb.checked = saved[cb.dataset.ingredient] || false;
    });
  }
  function saveChecklist() {
    const saved = {};
    checkboxes.forEach(cb => saved[cb.dataset.ingredient] = cb.checked);
    localStorage.setItem(storageKey, JSON.stringify(saved));
  }

  loadChecklist();
  checkboxes.forEach(cb => cb.addEventListener("change", saveChecklist));

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      checkboxes.forEach(cb => cb.checked = false);
      saveChecklist();
    });
  }
});

// === Scroll Animations ===
const animatedElements = document.querySelectorAll(".animate");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

animatedElements.forEach(el => observer.observe(el));

// === Search Filter (basic client-side) ===
const searchBar = document.getElementById("searchBar");
const searchBtn = document.getElementById("searchBtn");
if (searchBar && searchBtn) {
  searchBtn.addEventListener("click", () => {
    const term = searchBar.value.toLowerCase();
    document.querySelectorAll(".recipe-card").forEach(card => {
      const title = card.dataset.title.toLowerCase();
      card.style.display = title.includes(term) ? "block" : "none";
    });
  });
}
// === Trending Carousel Arrows ===
const carousel = document.getElementById("trendingCarousel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (carousel && prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: -250, behavior: "smooth" });
  });
  nextBtn.addEventListener("click", () => {
    carousel.scrollBy({ left: 250, behavior: "smooth" });
  });
}
