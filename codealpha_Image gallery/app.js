document.querySelectorAll(".gallery-item img").forEach((img) => {
  img.addEventListener("error", function () {
    this.src =
      "https://placehold.co/400x300?text=" +
      encodeURIComponent(this.alt || "Image");
  });
});

// grab all gallery items
let items = document.querySelectorAll(".gallery-item");
let currentIndex = 0;
let visibleItems = [...items]; // items currently shown (based on filter)

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");

// open lightbox when image clicked
items.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentIndex = visibleItems.indexOf(item);
    openLightbox(item);
  });
});

function openLightbox(item) {
  let img = item.querySelector("img");
  lightboxImg.src = img.src;
  lightboxCaption.textContent = img.alt;
  lightbox.classList.add("active");
}

// close lightbox
document.getElementById("closeBtn").addEventListener("click", () => {
  lightbox.classList.remove("active");
});

// close if clicked outside image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

// next / prev buttons
document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  openLightbox(visibleItems[currentIndex]);
});

document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  openLightbox(visibleItems[currentIndex]);
});

// keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "ArrowRight") document.getElementById("nextBtn").click();
  if (e.key === "ArrowLeft") document.getElementById("prevBtn").click();
  if (e.key === "Escape") lightbox.classList.remove("active");
});

// filter buttons
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // active button styling
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    let filter = btn.getAttribute("data-filter");

    items.forEach((item) => {
      if (filter === "all" || item.getAttribute("data-category") === filter) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });

    // update visible items list for lightbox navigation
    visibleItems = [...items].filter(
      (item) => !item.classList.contains("hidden"),
    );
  });
});
