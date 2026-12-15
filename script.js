
const balloonContainer = document.getElementById("balloonContainer");
const confettiContainer = document.getElementById("confettiContainer");
const balloonScreen = document.getElementById("balloonScreen");
const welcomeCard = document.getElementById("welcomeCard");

const celebrateBtn = document.getElementById("celebrateBtn");
const thanksMessage = document.getElementById("thanksMessage");

const celebrationEffectContainer =
    document.getElementById("celebrationEffectContainer");


const balloonColors = [
    "#ff4f81",
    "#ff914d",
    "#ffdb4d",
    "#55cf83",
    "#42bde8",
    "#8170ed",
    "#d76adf",
    "#ff6b6b",
    "#55d6be",
    "#f78fb3",
    "#9b8afb",
    "#f7a35c"
];

const celebrationColors = [
    "#ff4f81",
    "#ffcc4d",
    "#55cf83",
    "#42bde8",
    "#a17cf4",
    "#ff914d",
    "#ffffff"
];


// CREATE BALLOONS

function createBalloons() {

    const totalBalloons = 150;

    for (let i = 0; i < totalBalloons; i++) {

        const balloon = document.createElement("div");

        balloon.classList.add("balloon");

        const sizes = [25, 35, 45, 55, 65, 75, 85, 95];

        const size = sizes[
            Math.floor(Math.random() * sizes.length)
        ];

        balloon.style.width = size + "px";
        balloon.style.height = (size * 1.25) + "px";

        const color = balloonColors[
            Math.floor(Math.random() * balloonColors.length)
        ];

        balloon.style.background = color;

        const column = i % 15;

        const leftPosition =
            (column * (100 / 15)) + (Math.random() * 4);

        balloon.style.left = Math.min(leftPosition, 98) + "%";

        const duration = 6 + Math.random() * 6;

        balloon.style.animationDuration = duration + "s";
        balloon.style.animationDelay = (Math.random() * 4) + "s";

        balloonContainer.appendChild(balloon);

        setTimeout(() => {
            balloon.remove();
        }, (duration + 5) * 1000);
    }
}


// CREATE CONFETTI

function createConfetti(container, total = 160) {

    for (let i = 0; i < total; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "%";

        piece.style.background =
            celebrationColors[
                Math.floor(Math.random() * celebrationColors.length)
            ];

        piece.style.width = (5 + Math.random() * 8) + "px";
        piece.style.height = (8 + Math.random() * 12) + "px";

        const duration = 3 + Math.random() * 4;

        piece.style.animationDuration = duration + "s";
        piece.style.animationDelay = (Math.random() * 2) + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 9000);
    }
}


// CREATE SPARKLES

function createSparkles(container, total = 100) {

    const sparkleSymbols = ["✨", "✦", "⭐", "✧", "🌟"];

    for (let i = 0; i < total; i++) {

        const sparkle = document.createElement("span");

        sparkle.classList.add("sparkle");

        sparkle.textContent =
            sparkleSymbols[
                Math.floor(Math.random() * sparkleSymbols.length)
            ];

        sparkle.style.left = Math.random() * 100 + "%";

        sparkle.style.fontSize =
            (12 + Math.random() * 20) + "px";

        const duration = 3 + Math.random() * 4;

        sparkle.style.animationDuration = duration + "s";
        sparkle.style.animationDelay = (Math.random() * 3) + "s";

        container.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 9000);
    }
}


// START INTRO CELEBRATION

function startCelebration() {

    createBalloons();

    createConfetti(confettiContainer, 160);

    createSparkles(confettiContainer, 100);

    // Open main welcome card after 11 seconds

    setTimeout(() => {

        balloonScreen.classList.add("hide");

        welcomeCard.classList.add("show");

    }, 11000);
}


// CELEBRATE BUTTON

celebrateBtn.addEventListener("click", function () {

    celebrateBtn.style.display = "none";

    thanksMessage.style.display = "block";

    // Only confetti and sparkles
    // No floating hearts

    createConfetti(celebrationEffectContainer, 160);

    createSparkles(celebrationEffectContainer, 100);

    // Repeat celebration

    setTimeout(() => {

        createConfetti(celebrationEffectContainer, 120);

        createSparkles(celebrationEffectContainer, 70);

    }, 1200);

    setTimeout(() => {

        createConfetti(celebrationEffectContainer, 120);

        createSparkles(celebrationEffectContainer, 70);

    }, 2400);

});


// PAGE LOAD

window.addEventListener("load", function () {

    startCelebration();

});
