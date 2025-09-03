// Hamburger
// Toggle menu mobile
const menuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const svgIcons = menuButton.querySelectorAll("svg");

menuButton.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  svgIcons.forEach((icon) => icon.classList.toggle("hidden"));
});

// Hero
const slides = ["slide1", "slide2", "slide3"];
let currentIndex = 0;

function showNextSlide() {
  slides.forEach((id) => {
    const el = document.getElementById(id);
    el.classList.add("opacity-0");
    el.classList.remove("opacity-100");
  });
  const nextIndex = (currentIndex + 1) % slides.length;
  const nextSlide = document.getElementById(slides[nextIndex]);
  nextSlide.classList.remove("opacity-0");
  nextSlide.classList.add("opacity-100");
  currentIndex = nextIndex;
}
setInterval(showNextSlide, 3000);

// Galeri
const galleryData = {
  1: {
    img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
    alt: "Foto kebun tomat dengan tanaman tomat merah matang",
    title: "Kebun Tomat",
    desc: `Kebun tomat kami dipenuhi dengan tanaman tomat merah yang segar dan matang. Setiap tanaman dirawat dengan penuh perhatian untuk menghasilkan buah yang berkualitas tinggi dan sehat. Proses penanaman dan perawatan dilakukan secara organik untuk menjaga kesuburan tanah dan kesehatan tanaman.

Kami menggunakan pupuk alami dan sistem irigasi yang efisien untuk memastikan tanaman mendapatkan nutrisi dan air yang cukup. Hasil panen kami selalu segar dan siap untuk dipasarkan ke komunitas dan pelanggan setia kami.`,
  },
  2: {
    img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80",
    alt: "Foto tanaman cabai merah segar di kebun",
    title: "Tanaman Cabai",
    desc: `Tanaman cabai di kebun kami tumbuh subur dengan buah cabai merah yang pedas dan segar. Kami menggunakan metode perawatan alami dan pengendalian hama yang ramah lingkungan untuk memastikan hasil panen yang optimal dan berkualitas. Cabai ini menjadi salah satu produk unggulan KWT.

Selain itu, kami rutin melakukan pemangkasan dan pemupukan untuk menjaga kesehatan tanaman dan meningkatkan produksi. Cabai kami sangat diminati karena kualitas dan rasa pedasnya yang khas.`,
  },
};

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");

document.querySelectorAll(".read-more-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-target");
    const data = galleryData[id];
    if (data) {
      modalImg.src = data.img;
      modalImg.alt = data.alt;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden"; // prevent background scroll
    }
  });
});

modalClose.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
});

// Close modal on outside click
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modalClose.click();
  }
});

// Close modal on ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    modalClose.click();
  }
});

// AOS
AOS.init({
  duration: 1000, // durasi animasi default
  once: true, // animasi hanya sekali saat scroll
  offset: 100, // jarak trigger animasi
});
