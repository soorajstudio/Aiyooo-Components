// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Marvel Movie Poster Assets
const images = [
  "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg", // Avengers: Endgame
  "https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg", // Avengers: Infinity War
  "https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg", // Spider-Man: Across the Spider-Verse
  "https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png", // Spider-Man: Into the Spider-Verse
  "https://upload.wikimedia.org/wikipedia/en/3/37/Logan_2017_poster.jpg", // Logan
  "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg", // Spider-Man: No Way Home
  "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg", // Iron Man
  "https://upload.wikimedia.org/wikipedia/en/9/9e/Captain_America_The_Winter_Soldier_poster.jpg", // Captain America: The Winter Soldier
  "https://upload.wikimedia.org/wikipedia/en/3/33/Guardians_of_the_Galaxy_%28film%29_poster.jpg", // Guardians of the Galaxy
  "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg", // The Avengers
  "https://upload.wikimedia.org/wikipedia/en/7/7d/Thor_Ragnarok_poster.jpg", // Thor: Ragnarok
  "https://upload.wikimedia.org/wikipedia/en/0/0c/X-Men_Days_of_Future_Past_poster.jpg", // X-Men: Days of Future Past
  "https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg", // Black Panther
  "https://upload.wikimedia.org/wikipedia/en/5/53/Captain_America_Civil_War_poster.jpg", // Captain America: Civil War
  "https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg", // Deadpool & Wolverine
  "https://upload.wikimedia.org/wikipedia/en/7/74/Guardians_of_the_Galaxy_Vol._3_poster.jpg", // Guardians of the Galaxy Vol. 3
  "https://upload.wikimedia.org/wikipedia/en/a/a1/Doctor_Strange_%282016_film%29_poster.jpg", // Doctor Strange
  "https://upload.wikimedia.org/wikipedia/en/7/74/Shang-Chi_and_the_Legend_of_the_Ten_Rings_poster.jpeg", // Shang-Chi and the Legend of the Ten Rings
  "https://upload.wikimedia.org/wikipedia/en/4/4e/Spider-Man_2_USA_poster.jpg", // Spider-Man 2
  "https://upload.wikimedia.org/wikipedia/en/3/3e/X2_poster.jpg", // X2: X-Men United
  "https://upload.wikimedia.org/wikipedia/en/3/37/Captain_America_The_First_Avenger_poster.jpg" // Captain America: The First Avenger
];

// Duplicate to create a full 24-card sphere
const galleryItems = [...images, ...images].slice(0, 24);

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
