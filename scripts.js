// Typewritter
const words = [
  "Back Pain",
  "Sleepiness",
  "Hunger",
  "and Nonstop Laziness"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typing.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }

  } else {

    typing.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex++;

      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
    }

  }

  const speed = isDeleting ? 60 : 100;
  setTimeout(typeEffect, speed);
}

typeEffect();

const hero = document.querySelector(".hero");

document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;

  hero.style.setProperty("--move-x", `${x}px`);
  hero.style.setProperty("--move-y", `${y}px`);
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.querySelector(".theme-icon");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeIcon.textContent = "☀";
  } else {
    themeIcon.textContent = "☾";
  }
});