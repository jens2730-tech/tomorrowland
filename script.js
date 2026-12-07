const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");

    document.querySelectorAll(".faq-item.open").forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove("open");
      }
    });

    item.classList.toggle("open");
  });
});

const dayTabs = document.querySelectorAll(".pill-tab");

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    dayTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

   
  });
});


const track = document.getElementById("carouselTrack");
const scrollLeftBtn = document.getElementById("scrollLeft");
const scrollRightBtn = document.getElementById("scrollRight");

if (track && scrollLeftBtn && scrollRightBtn) {
  const featuredIndex = Math.floor(cards.length / 2); 

  function renderCarousel() {
    cards.forEach((card, i) => {
      const isFeatured = i === featuredIndex;
      card.classList.toggle("featured", isFeatured);

      let bar = card.querySelector(".progress-bar");
      if (isFeatured && !bar) {
        bar = document.createElement("div");
        bar.className = "progress-bar";
        bar.innerHTML = "<span></span>";
        card.appendChild(bar);
      } else if (!isFeatured && bar) {
        bar.remove();
      }

    
      track.appendChild(card);
    });
  }

  scrollRightBtn.addEventListener("click", () => {
    cards.push(cards.shift()); 
    renderCarousel();
  });

  scrollLeftBtn.addEventListener("click", () => {
    cards.unshift(cards.pop());
    renderCarousel();
  });
}
