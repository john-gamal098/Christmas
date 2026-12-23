// 24 messages — feel free to edit the title and message of every gift.
const gifts = [
  {
    title: "A Little Reminder",
    message: "Just a little reminder that you're appreciated more than you probably realize. I'm really lucky to have you in my life."
  },
  {
    title: "Your Kind Heart",
    message: "One of the things I admire most about you is your kind heart. The world needs more people who bring warmth wherever they go."
  },
  {
    title: "A Smile for You",
    message: "I hope something makes you smile today. And if the day gets a little heavy, remember that brighter moments are always waiting ahead."
  },
  {
    title: "You Make Things Better",
    message: "Somehow, even an ordinary day can become a good memory when I get to share a laugh with you. Never underestimate that magic."
  },
  {
    title: "A Tiny Compliment",
    message: "You're thoughtful, funny, and wonderfully yourself. Don't ever feel like you need to be anyone else."
  },
  {
    title: "Good Memories",
    message: "I'm grateful for the little moments, random conversations, silly jokes, and memories that make our friendship special."
  },
  {
    title: "Keep Shining",
    message: "Keep doing your thing and chasing what makes you happy. You have so much potential, and I hope you never forget it."
  },
  {
    title: "You Deserve The Best",
    message: "I hope life brings you the kind of happiness that feels peaceful, genuine, and bigger than anything you expected."
  },
  {
    title: "A Cozy Wish",
    message: "Wishing you warm drinks, cozy evenings, good music, and plenty of reasons to feel happy this winter."
  },
  {
    title: "Never Doubt Yourself",
    message: "On the days when you question yourself, remember how capable you are. You've got this, one step at a time."
  },
  {
    title: "The Little Things",
    message: "I hope you always find joy in the little things: pretty skies, favorite songs, unexpected messages, and laughter that lasts too long."
  },
  {
    title: "A Thank You",
    message: "Thank you for being part of my life and for all the little ways you make it better. They mean more than you know."
  },
  {
    title: "Your Own Kind of Magic",
    message: "You have your own way of making people feel welcome and making moments memorable. That's a pretty special kind of magic."
  },
  {
    title: "More Adventures",
    message: "Here's to more spontaneous plans, new places, funny stories, and memories we'll probably laugh about for years."
  },
  {
    title: "A Little Peace",
    message: "I hope you give yourself permission to rest, take things slowly, and enjoy a moment without worrying about what comes next."
  },
  {
    title: "You Are Valued",
    message: "You matter, your feelings matter, and your presence makes a difference. I hope you feel appreciated today and every day."
  },
  {
    title: "A Festive Hug",
    message: "Imagine this message wrapped in the softest blanket, sprinkled with snowflakes, and delivered with the warmest Christmas wishes."
  },
  {
    title: "Stay Wonderful",
    message: "Please keep your humor, your ideas, your dreams, and all the little things that make you you. They're worth celebrating."
  },
  {
    title: "A Bright Future",
    message: "I hope the days ahead bring exciting opportunities, lovely surprises, and the confidence to go after what you really want."
  },
  {
    title: "Friendship Is A Gift",
    message: "Not every gift comes in a box. Some arrive as people who make life more fun, more meaningful, and a little brighter. You're one of those gifts."
  },
  {
    title: "A Christmas Wish",
    message: "May your Christmas be full of comfort, laughter, beautiful moments, and the people who make you feel at home."
  },
  {
    title: "One More Thank You",
    message: "Before the year ends, I just want to say I'm thankful for you. I hope you know how much your friendship is valued."
  },
  {
    title: "A New Chapter",
    message: "Whatever the next chapter brings, I hope it is kind to you. May you find new reasons to smile, grow, and feel proud of yourself."
  },
  {
    title: "The Biggest Wish",
    message: "My biggest wish for you is a year filled with genuine happiness, good health, peaceful days, and countless moments worth remembering. Merry Christmas and Happy New Year! ♡"
  }
];

const giftGrid = document.getElementById("giftGrid");
const modal = document.getElementById("messageModal");
const modalDay = document.getElementById("modalDay");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const nextGiftButton = document.getElementById("nextGiftButton");
const giftCelebration = document.getElementById("giftCelebration");

let currentGiftIndex = 0;

// Open the princess wardrobe and start the Christmas song from the same click.
const cabinet = document.getElementById("princessCabinet");
const cabinetDoors = document.getElementById("cabinetDoors");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");
let musicEnabled = false;
let cabinetOpened = false;

async function startMusic() {
  try {
    await backgroundMusic.play();
    musicEnabled = true;
    musicToggle.classList.add("music-playing");
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "MUSIC ON";
  } catch (error) {
    musicEnabled = false;
    musicToggle.classList.remove("music-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "ADD MP3 FILE";
    console.warn("Place jingle-bell-rock.mp3 beside index.html to play the song.", error);
  }
}

function openCabinet() {
  if (cabinetOpened) return;
  cabinetOpened = true;
  cabinet.classList.add("cabinet-open");
  cabinetDoors.setAttribute("aria-hidden", "true");
  startMusic();
}

cabinetDoors.querySelectorAll(".wardrobe-door").forEach(door => {
  door.addEventListener("click", openCabinet);
});

musicToggle.addEventListener("click", () => {
  if (musicEnabled) {
    backgroundMusic.pause();
    musicEnabled = false;
    musicToggle.classList.remove("music-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "MUSIC OFF";
  } else {
    startMusic();
  }
});

// Create the 24 gift buttons.
gifts.forEach((gift, index) => {
  const giftButton = document.createElement("button");
  giftButton.className = `gift gift-style-${index % 4}`;
  giftButton.type = "button";
  giftButton.setAttribute("aria-label", `Open gift ${index + 1}: ${gift.title}`);

  const giftSymbols = ["✦", "❄", "♕", "♡"];
  giftButton.innerHTML = `
    <span class="treasure-lid" aria-hidden="true"><i></i></span>
    <span class="treasure-ribbon" aria-hidden="true"></span>
    <span class="treasure-medallion" aria-hidden="true">${giftSymbols[index % giftSymbols.length]}</span>
    <span class="gift-number">${String(index + 1).padStart(2, "0")}</span>
    <span class="gift-label">A SURPRISE</span>
    <span class="treasure-foot" aria-hidden="true"></span>
  `;

  giftButton.addEventListener("click", () => { if (cabinetOpened) openGift(index); });
  giftGrid.appendChild(giftButton);
});

// Show a gift's message in the popup.
function createGiftCelebration() {
  if (!giftCelebration) return;
  giftCelebration.replaceChildren();
  const colors = ["#f7d77e", "#f18aaa", "#e84c5d", "#4fbd83", "#a88be8", "#fff2c8"];
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement("span");
    piece.className = "gift-confetti";
    const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.35;
    const distance = 115 + Math.random() * 190;
    piece.style.setProperty("--piece-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--piece-y", `${Math.sin(angle) * distance - 35}px`);
    piece.style.setProperty("--piece-rotate", `${Math.random() * 900 - 450}deg`);
    piece.style.setProperty("--piece-w", `${5 + Math.random() * 7}px`);
    piece.style.setProperty("--piece-h", `${7 + Math.random() * 10}px`);
    piece.style.setProperty("--piece-radius", Math.random() > 0.65 ? "50%" : "2px");
    piece.style.setProperty("--piece-color", colors[Math.floor(Math.random() * colors.length)]);
    piece.style.setProperty("--piece-duration", `${1.05 + Math.random() * 0.75}s`);
    piece.style.setProperty("--piece-delay", `${0.82 + Math.random() * 0.2}s`);
    giftCelebration.appendChild(piece);
  }
}

function openGift(index) {
  currentGiftIndex = index;
  createGiftCelebration();
  const gift = gifts[index];

  modalDay.textContent = `A LITTLE NOTE · GIFT ${String(index + 1).padStart(2, "0")}`;
  modalTitle.textContent = gift.title;
  modalMessage.textContent = gift.message;

  modal.classList.remove("is-opening");
  void modal.offsetWidth;
  modal.classList.add("is-open", "is-opening");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  nextGiftButton.focus();
}

// Close the popup.
function closeModal() {
  modal.classList.remove("is-open", "is-opening");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Close when clicking the backdrop or close button.
modal.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") {
    closeModal();
  }
});

// Close with Escape key.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

// Open another gift in a circular order.
nextGiftButton.addEventListener("click", () => {
  const nextIndex = (currentGiftIndex + 1) % gifts.length;
  openGift(nextIndex);
});

// Add decorative falling snowflakes.
function createSnowfall() {
  const snowfall = document.getElementById("snowfall");
  const snowflakeCount = 95;
  const symbols = ["•", "✧", "❄"];

  for (let i = 0; i < snowflakeCount; i++) {
    const snowflake = document.createElement("span");
    snowflake.className = "snowflake";
    snowflake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = Math.random() * 9 + 5;
    const duration = Math.random() * 16 + 8;
    const delay = Math.random() * -25;
    const drift = `${Math.random() * 260 - 130}px`;

    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.filter = `blur(${Math.random() * 1.2}px)`;
    snowflake.style.animationDirection = Math.random() > .5 ? "normal" : "reverse";
    snowflake.style.fontSize = `${size}px`;
    snowflake.style.opacity = Math.random() * 0.55 + 0.2;
    snowflake.style.animationDuration = `${duration}s`;
    snowflake.style.animationDelay = `${delay}s`;
    snowflake.style.setProperty("--drift", drift);

    snowfall.appendChild(snowflake);
  }
}

createSnowfall();
