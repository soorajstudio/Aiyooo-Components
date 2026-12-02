// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Provided Image Assets
const images = [
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/xtra-group6.jpg?v=1764351424",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/dp-pack2.jpg?v=1764343183",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cc-dp.jpg?v=1764280792",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cc-serum.jpg?v=1764279474",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cc-col-square.webp?v=1762416360",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/dp-bag-square-01-01.webp?v=1757416671",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/dermd-products.png?v=1753033534",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/candle-square-05-01.webp?v=1750833640",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/cps-square-01-01.webp?v=1748419375",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/exf-square-02.jpg?v=1750856965",
  "https://cdn.shopify.com/s/files/1/0185/5999/1872/files/fes-square-02.webp?v=1748941779"
];

// Duplicate to create a full dense sphere
const galleryItems = [...images, ...images, ...images].slice(0, 24);

const sphere = document.getElementById("sphere");
const radius = window.innerWidth < 768 ? 200 : 380;

// 1. Generate Fibonacci Sphere 3D Layout
galleryItems.forEach((src, i) => {
  const card = document.createElement("div");
  card.classList.add("clay-card");

  const img = document.createElement("img");
  img.src = src;
  card.appendChild(img);

  // Math for Fibonacci sphere distribution
  const phi = Math.acos(1 - (2 * (i + 0.5)) / galleryItems.length);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;

  const x = radius * Math.cos(theta) * Math.sin(phi);
  const y = radius * Math.sin(theta) * Math.sin(phi);
  const z = radius * Math.cos(phi);

  // Calculate rotation so cards face outward relative to the center
  const rotY = Math.atan2(x, z) * (180 / Math.PI);
  const rotX = Math.asin(-y / radius) * (180 / Math.PI);

  card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;

  // Store original Z rotation for scroll highlighting
  card.dataset.index = i;
  sphere.appendChild(card);
});

// 2. Animate Sphere on Scroll
let sphereRotation = gsap.to(sphere, {
  rotateY: 360 * 2, // 2 full rotations
  rotateX: 45, // Slight tilt for 3D depth
  ease: "none",
  scrollTrigger: {
    trigger: ".gallery-container",
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
    onUpdate: (self) => updateActiveCard(self.progress)
  }
});

// 3. Highlight Front-Facing Card
const allCards = document.querySelectorAll(".clay-card");

function updateActiveCard(progress) {
  // Highlight a few cards simulating coming to the front focus
  const focusIndex = Math.floor(progress * galleryItems.length);
  allCards.forEach((card, idx) => {
    if (Math.abs(idx - focusIndex) < 2) {
      card.classList.add("active-card");
    } else {
      card.classList.remove("active-card");
    }
  });
}
