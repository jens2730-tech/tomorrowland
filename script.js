/* =========================================================
   TOMORROWLAND — small interactions
   This file is intentionally short and commented so it's easy
   to follow if JavaScript is still new to you. Each block only
   runs if the matching element actually exists on the page,
   so this one file is safe to include on every page.
   ========================================================= */

/* ---------- 1. FAQ accordion (tickets.html) ---------- */
// Grab every question button inside a .faq-item
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");

    // Close any other open FAQ item first (accordion behaviour).
    document.querySelectorAll(".faq-item.open").forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove("open");
      }
    });

    // Toggle this one open/closed.
    item.classList.toggle("open");
  });
});

/* ---------- 2. Day tabs (lineup.html) ---------- */
const dayTabs = document.querySelectorAll(".pill-tab");

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove "active" from every tab, then add it back to the one clicked.
    dayTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    // NOTE for next steps: right now every day shows the same artists.
    // A beginner-friendly next step would be giving each artist card a
    // data-day="1" attribute and hiding/showing cards based on
    // tab.dataset.day. That's a great "part 2" improvement to try.
  });
});

/* ---------- 3. Artist carousel arrows (lineup.html) ---------- */
const track = document.getElementById("carouselTrack");
const scrollLeftBtn = document.getElementById("scrollLeft");
const scrollRightBtn = document.getElementById("scrollRight");

if (track && scrollLeftBtn && scrollRightBtn) {
  const scrollAmount = 220; // roughly one card width

  scrollLeftBtn.addEventListener("click", () => {
    track.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  scrollRightBtn.addEventListener("click", () => {
    track.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });
}
