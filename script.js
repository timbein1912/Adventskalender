// script.js

// Debug-Modus über ?debug aktivieren
const params = new URLSearchParams(window.location.search);
const DEBUG = params.has("debug");

const dinnerDates = [
  { door: 1, date: "6. Dezember" },
  { door: 2, date: "7. Dezember" },
  { door: 3, date: "8. Dezember" },
  { door: 4, date: "9. Dezember" },
  { door: 5, date: "10. Dezember" },
  { door: 6, date: "11. Dezember" }
];

function getSelection(door) {
  const saved = localStorage.getItem(`advent-dinner-${door}`);
  if (!saved) return null;

  try {
    return JSON.parse(saved);
  } catch {
    return { name: saved, link: "" };
  }
}

function renderDinnerMenu() {
  const menu = document.getElementById("dinner-menu");
  if (!menu) return;

  menu.innerHTML = "";

  dinnerDates.forEach(({ door, date }) => {
    const selected = getSelection(door);
    const item = document.createElement("article");
    item.className = "dinner-item";

    item.innerHTML = `
      <div class="dinner-date">
        <span class="dinner-number">${String(door).padStart(2, "0")}</span>
        <strong>${date}</strong>
      </div>
      <div class="dinner-choice ${selected ? "selected" : "empty"}">
        ${selected
          ? `🍽️ ${selected.name}${selected.link ? ` · <a class="menu-link" href="${selected.link}" target="_blank" rel="noopener noreferrer">Instagram-Link</a>` : ""}`
          : "Noch offen"}
      </div>
    `;

    menu.appendChild(item);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const calendar = document.getElementById("calendar");

  if (DEBUG) {
    document.body.classList.add("debug-mode");

    const resetContainer = document.getElementById("debug-reset");
    if (resetContainer) {
      resetContainer.innerHTML = `
        <button id="reset-selections" class="reset-button" type="button">
          Alle Testauswahlen zurücksetzen
        </button>
      `;

      document.getElementById("reset-selections").addEventListener("click", () => {
        if (!window.confirm("Alle sechs gespeicherten Abendessen-Auswahlen löschen?")) return;

        dinnerDates.forEach(({ door }) => {
          localStorage.removeItem(`advent-dinner-${door}`);
        });

        window.location.reload();
      });
    }
  }

  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth();

  dinnerDates.forEach(({ door, date }) => {
    const link = document.createElement("a");
    link.className = "door";
    link.href = `doors/${door}.html`;
    link.setAttribute("aria-label", `Türchen ${door} für ${date}`);

    const selection = getSelection(door);
    link.innerHTML = `
      <span class="door-number">${door}</span>
      ${selection ? '<span class="door-check" title="Bereits gewählt">✓</span>' : ""}
    `;

    const isDecember = currentMonth === 11;
    const isOpen = isDecember && door <= currentDay;

    if (!DEBUG && !isOpen) {
      link.classList.add("locked");
      link.href = "#";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        alert(`Dieses Türchen öffnet sich am ${door}. Dezember!`);
      });
    }

    calendar.appendChild(link);
  });

  renderDinnerMenu();
});
