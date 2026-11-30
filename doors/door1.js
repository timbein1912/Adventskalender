const storageKey = "advent-dinner-1";
const choices = document.querySelectorAll(".meal-choice");
const status = document.getElementById("selection-status");

function showSelection(mealName) {
  choices.forEach((choice) => {
    const selected = choice.dataset.meal === mealName;
    choice.classList.toggle("selected", selected);
    choice.setAttribute("aria-pressed", String(selected));
  });

  status.textContent = mealName
    ? `${mealName} wurde für den 6. Dezember gespeichert.`
    : "";
}

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const mealName = choice.dataset.meal;
    localStorage.setItem(storageKey, JSON.stringify({ name: mealName, link: "" }));
    showSelection(mealName);
  });
});

const saved = localStorage.getItem(storageKey);
if (saved) {
  try {
    showSelection(JSON.parse(saved).name);
  } catch {
    showSelection(saved);
  }
}
