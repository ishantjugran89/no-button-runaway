const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const bgMusic = document.getElementById("bg-music");

let noClickCount = 0;
let musicStarted = false;

// Messages for NO button
const noMessages = [
  "Are you sure? 😢",
  "sachiii mainnn 🥺",
  "Last chance 😭"
];

// 🎵 Music – start on first click, play only 30 sec
document.addEventListener(
  "click",
  () => {
    if (!musicStarted) {
      bgMusic.volume = 0.3;
      bgMusic.play().catch(() => {});
      musicStarted = true;

      setTimeout(() => {
        bgMusic.pause();
      }, 300000);
    }
  },
  { once: true }
);

// ❤️ YES button (always works)
yesBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();

  console.log("YES clicked");
  if (typeof gtag === "function") {
    gtag("event", "yes_clicked");
  }

  document.getElementById("app").innerHTML = `
    <div class="final-screen">
      <h1>💖 bas bas muje ptta tha tum chologiii 💖</h1>
      <h2>I knew it 😍</h2>
    </div>
  `;
});

// 😈 NO button logic (CLICK BASED ONLY)
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();

  noClickCount++;

  // First 3 clicks → text only
  if (noClickCount <= 3) {
    noBtn.innerText = noMessages[noClickCount - 1];
    return;
  }

  // 4th click onwards → MOVE using transform (SAFE)
  moveNoButton();

  if (typeof gtag === "function") {
    gtag("event", "no_clicked");
  }
});

// 🏃 Move NO button using transform (NEVER disappears)
function moveNoButton() {
  const x = Math.random() * 200 - 100; // -100 to +100
  const y = Math.random() * 120 - 60;  // -60 to +60

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
function heartExplosion() {
  const explosion = document.getElementById("explosion");
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("span");
    heart.innerText = "💖";
    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.setProperty("--x", `${Math.random()*400-200}px`);
    heart.style.setProperty("--y", `${Math.random()*400-200}px`);
    explosion.appendChild(heart);

    setTimeout(() => heart.remove(), 1200);
  }
}
heartExplosion();
