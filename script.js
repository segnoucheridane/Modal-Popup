/*
 * script.js — Modal
 * ──────────────────
 * openModal(id)  — shows the backdrop with that id
 * closeModal(id) — hides it
 *
 * Also closes on:
 *   - clicking the dark backdrop (outside the modal card)
 *   - pressing the Escape key
 */

function openModal(id) {
  document.getElementById(id).classList.add("is-open");
  document.body.style.overflow = "hidden";   /* stop page scrolling */
}

function closeModal(id) {
  document.getElementById(id).classList.remove("is-open");
  document.body.style.overflow = "";
}

/* Click backdrop to close */
document.querySelectorAll(".backdrop").forEach(function (backdrop) {
  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) closeModal(backdrop.id);
  });
});

/* Escape key closes any open modal */
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    document.querySelectorAll(".backdrop.is-open").forEach(function (b) {
      closeModal(b.id);
    });
  }
});