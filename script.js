// Balloons and confetti for decorations
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.className = "balloon";
  balloon.style.left = `${Math.random() * 100}vw`;
  balloon.style.background = `hsl(${Math.floor(Math.random() * 360)},80%,80%)`;
  document.getElementById("decorations").appendChild(balloon);
  setTimeout(() => balloon.remove(), 8000);
}

function launchConfettiBurst() {
  for (let i = 0; i < 28; i++) createConfetti();
}

function createConfetti() {
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = `${Math.random() * 99}vw`;
  confetti.style.background = `hsl(${Math.floor(Math.random() * 360)},90%,70%)`;
  confetti.style.animationDuration = `${0.6 + Math.random()}s`;
  document.getElementById("decorations").appendChild(confetti);
  setTimeout(() => confetti.remove(), 2400);
}

setInterval(createBalloon, 1800);

const moreWishesBtn = document.getElementById("moreWishesBtn");
const moreWishes = document.getElementById("moreWishes");

moreWishesBtn.addEventListener("click", () => {
  if (moreWishes.classList.contains("hidden")) {
    moreWishes.classList.remove("hidden");
    launchConfettiBurst();
    moreWishesBtn.innerText = "Bring on More!";
  } else {
    launchConfettiBurst();
    moreWishes.innerHTML += "<p>🌷 I love you, happy birthday! 🌷</p>";
    moreWishesBtn.disabled = true;
    setTimeout(() => {
      moreWishesBtn.style.display = "none";
    }, 1700);
  }
});

// Surprise Buttons
window.addEventListener("DOMContentLoaded", () => {
  const playSongBtn = document.getElementById("playSongBtn");
  const showStoryBtn = document.getElementById("showStoryBtn");
  const hugBtn = document.getElementById("hugBtn");
  const audio = document.getElementById("birthdaySong");
  const popupMessage = document.getElementById("popupMessage");

  if (playSongBtn && audio) {
    playSongBtn.onclick = () => {
      audio.currentTime = 0;
      audio.play();
      displayPopup("🎶 Playing a special song for you🎶");
    };
  }

  if (showStoryBtn) {
    showStoryBtn.onclick = showLoveStory;
  }

  if (hugBtn) {
    hugBtn.onclick = () => {
      sendHug();
      displayPopup("🤗 Sending you a warm, squishy hug!");
    };
  }

  // Random compliment/joke popup every 20s
  setInterval(() => {
    if (document.hasFocus() && Math.random() < 0.6)
      displayPopup(randomPopupMsg());
  }, 20000);
});

function displayPopup(msg) {
  const popup = document.getElementById("popupMessage");
  popup.innerHTML = msg;
  popup.classList.add("active");
  setTimeout(() => {
    popup.classList.remove("active");
  }, 2900);
}

function randomPopupMsg() {
  const popups = [
    "You light up my life! 😍",
    "Did you know? You're absolutely amazing!",
    "Wishing you giggles and sparkles today! ✨",
    "If kisses were stars, I'd give you the galaxy!",
    "You make every day feel special!",
    "Knock knock! Who's there? The best girlfriend ever! ❤️",
    "Hope your birthday is as beautiful as you are!",
  ];
  return popups[Math.floor(Math.random() * popups.length)];
}

function showLoveStory() {
  // Cute timeline story modal/box
  if (document.getElementById("loveStoryBox")) return; // Already open
  const box = document.createElement("div");
  box.id = "loveStoryBox";
  box.style.position = "fixed";
  box.style.left = "50%";
  box.style.top = "50%";
  box.style.transform = "translate(-50%,-50%)";
  box.style.background = "#fff6fa";
  box.style.color = "#a545d0";
  box.style.borderRadius = "22px";
  box.style.boxShadow = "0 4px 24px rgba(255,62,130,0.17)";
  box.style.maxWidth = "300px";
  box.style.zIndex = 101;
  box.style.padding = "1.7em 1.25em 1.2em 1.25em";
  box.innerHTML = `<b>Our Love Story</b><ol style='text-align:left;margin:1em 0 1em 1.2em;padding-left:0;'>
  <li>Met you, &amp; my life changed! 💘</li>
  <li>Laughed together, made precious memories 🥰</li>
  <li>Fell deeply in love 💑</li>
  <li>More cuddles, more inside jokes ☕️🐱</li>
  <li>And now, another birthday to celebrate you!</li>
</ol>
<p style='text-align:center'><b>Can't wait for so many more with you! 🥳</b></p>
<button id='closeStory' style='margin:0 auto;display:block;background:#ffd166;color:#a545d0;padding:0.65em 1.1em;border-radius:20px;border:none;'>Close</button>`;
  document.body.appendChild(box);
  document.getElementById("closeStory").onclick = () => box.remove();
}

function sendHug() {
  const moreWishes = document.getElementById("moreWishes");
  let hugDiv = document.getElementById("hugEmoji");
  if (!hugDiv) {
    hugDiv = document.createElement("div");
    hugDiv.id = "hugEmoji";
    hugDiv.className = "hug-emoji";
    hugDiv.innerText = "🤗🤗";
    moreWishes.appendChild(hugDiv);
  }
  hugDiv.style.animation = "none";
  // Restart animation
  setTimeout(() => {
    hugDiv.style.animation = "";
  }, 30);
}

// Decoration CSS via JS for balloons and confetti
const decorationsStyle = document.createElement("style");
decorationsStyle.innerHTML = `
.balloon {
  position: absolute;
  bottom: -60px;
  width: 32px;
  height: 46px;
  border-radius: 14px 14px 18px 18px / 20px 20px 30px 30px;
  background: #ffbfdc;
  z-index: 1;
  animation: floatBalloon 7.4s cubic-bezier(0.69,0.22,0.57,1) forwards;
  box-shadow: 0 6px 18px rgba(178,99,180,0.18);
}
@keyframes floatBalloon {
  0% { transform: translateY(0) scale(.94) rotate(-8deg); opacity: 0.82; }
  50% { transform: translateY(-60vh) scale(.98) rotate(8deg); opacity: 1; }
  100% { transform: translateY(-120vh) scale(1.03) rotate(-8deg); opacity: 0; }
}
.confetti {
  position: absolute;
  top: -12px;
  width: 10px;
  height: 18px;
  border-radius: 5px;
  background: #ffe066;
  animation: dropConfetti 1.2s linear forwards;
  z-index: 2;
}
@keyframes dropConfetti {
  0%   { transform: translateY(0) scale(1,1.2) rotate(-16deg); opacity: 1; }
  70%  { opacity: 1; }
  100% { transform: translateY(90vh) scale(1.3, 2) rotate(40deg); opacity: 0; }
}
`;
document.head.appendChild(decorationsStyle);
