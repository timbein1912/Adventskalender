const meals = [
  { name: "Pasta Carbonara", emoji: "🍝", note: "Cremig, herzhaft und klassisch", link: "" },
  { name: "Selbstgemachte Pizza", emoji: "🍕", note: "Knusprig und nach Wunsch belegt", link: "" },
  { name: "Rotes Thai-Curry", emoji: "🥥", note: "Leicht scharf mit Kokosnussmilch", link: "" },
  { name: "Burger & Pommes", emoji: "🍔", note: "Ein absolutes Wohlfühlessen", link: "" },
  { name: "Tacos", emoji: "🌮", note: "Bunt, frisch und zum Teilen", link: "" },
  { name: "Sushi Bowl", emoji: "🍚", note: "Frisch mit Reis und Gemüse", link: "" },
  { name: "Lasagne", emoji: "🥘", note: "Mit Käse überbacken und viel Liebe", link: "" },
  { name: "Gefüllte Paprika", emoji: "🫑", note: "Warme Küche mit frischem Gemüse", link: "" },
  { name: "Ramen", emoji: "🍜", note: "Wärmend, würzig und aromatisch", link: "" },
  { name: "Flammkuchen", emoji: "🥖", note: "Knusprig dünn und vielseitig", link: "" },
  { name: "Pulled Chicken", emoji: "🍗", note: "Langsam gegart und saftig", link: "" },
  { name: "Überraschungsgericht", emoji: "🎁", note: "Lass dich einfach überraschen", link: "" }
];

const params = new URLSearchParams(window.location.search);
const DEBUG = params.has("debug");
const door = Number(document.body.dataset.door);
const date = Number(document.body.dataset.date);
const storageKey = `advent-dinner-${door}`;

const card = document.getElementById("swipe-card");
const nameElement = document.getElementById("meal-name");
const emojiElement = document.getElementById("meal-emoji");
const noteElement = document.getElementById("meal-note");
const progressElement = document.getElementById("progress");
const chooseButton = document.getElementById("choose-button");
const skipButton = document.getElementById("skip-button");

let index = 0;
let startX = 0;
let currentX = 0;
let dragging = false;

function renderMealLink(link) {
  const oldLink = document.getElementById("meal-link");
  if (oldLink) oldLink.remove();

  if (!link) return;

  const anchor = document.createElement("a");
  anchor.id = "meal-link";
  anchor.className = "meal-link";
  anchor.href = link;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.textContent = "📸 Rezept / Instagram ansehen";
  card.appendChild(anchor);
}

function renderCard() {
  const meal = meals[index];
  emojiElement.textContent = meal.emoji;
  nameElement.textContent = meal.name;
  noteElement.textContent = meal.note;
  progressElement.textContent = `${index + 1} / ${meals.length}`;
  renderMealLink(meal.link);
  card.className = "swipe-card";
  card.style.transform = "";
}

function nextCard(direction) {
  card.classList.add(direction === "right" ? "fly-right" : "fly-left");

  window.setTimeout(() => {
    if (direction === "right") {
      saveSelection(meals[index]);
    } else {
      index = (index + 1) % meals.length;
      renderCard();
    }
  }, 260);
}

function saveSelection(meal) {
  const selection = {
    name: meal.name,
    link: meal.link || ""
  };

  localStorage.setItem(storageKey, JSON.stringify(selection));
  card.className = "swipe-card selected-card";
  emojiElement.textContent = "✓";
  nameElement.textContent = `${meal.name} gewählt!`;
  noteElement.textContent = `Für den ${date}. Dezember`;
  progressElement.textContent = "Auswahl gespeichert";
  renderMealLink(meal.link);
  chooseButton.textContent = "Gespeichert";
  chooseButton.disabled = true;
  skipButton.disabled = true;
}

function startDrag(event) {
  dragging = true;
  startX = event.clientX;
  card.setPointerCapture(event.pointerId);
}

function moveDrag(event) {
  if (!dragging) return;
  currentX = event.clientX - startX;
  const rotation = currentX / 18;
  card.style.transform = `translateX(${currentX}px) rotate(${rotation}deg)`;
}

function endDrag(event) {
  if (!dragging) return;
  dragging = false;

  if (currentX > 100) {
    nextCard("right");
  } else if (currentX < -100) {
    nextCard("left");
  } else {
    card.style.transform = "";
  }
  currentX = 0;
}

card.addEventListener("pointerdown", startDrag);
card.addEventListener("pointermove", moveDrag);
card.addEventListener("pointerup", endDrag);
card.addEventListener("pointercancel", endDrag);

skipButton.addEventListener("click", () => nextCard("left"));
chooseButton.addEventListener("click", () => nextCard("right"));

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") nextCard("left");
  if (event.key === "ArrowRight") nextCard("right");
});

const saved = localStorage.getItem(storageKey);
if (saved) {
  try {
    const selection = JSON.parse(saved);
    saveSelection(selection);
  } catch {
    const meal = meals.find((item) => item.name === saved);
    saveSelection(meal || { name: saved, link: "" });
  }
} else {
  renderCard();
}
