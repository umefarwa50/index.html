// Shared interactions for the birthday website
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => navLinks.classList.toggle("open"));
}

// Birthday wish button: creates a small confetti celebration.
const wishButton = document.querySelector("#wishButton");
if (wishButton) {
  wishButton.addEventListener("click", () => {
    const zone = document.querySelector("#confettiZone");
    const feedback = document.querySelector("#wishFeedback");
    feedback.textContent = "Your wish is on its way to the stars, Yasa! ✨";
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "%";
      piece.style.animationDelay = Math.random() * 0.7 + "s";
      piece.style.background = ["#b99bd9", "#f1c8e5", "#f7d98b", "#a8c8c0"][i % 4];
      zone.appendChild(piece);
      setTimeout(() => piece.remove(), 3600);
    }
  });
}

// Open the final gift.
const giftButton = document.querySelector("#giftButton");
if (giftButton) {
  giftButton.addEventListener("click", () => {
    giftButton.classList.add("opened");
    giftButton.querySelector(".gift-lid").style.transform = "translate(-25px,-65px) rotate(-25deg)";
    giftButton.style.display = "none";
    document.querySelector("#giftHint").style.display = "none";
    document.querySelector("#surpriseMessage").classList.add("show");
    document.querySelector(".gift-sparkles").textContent = "✦　✧　♡　✧　✦";
  });
}
