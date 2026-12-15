
const balloonContainer = document.getElementById("balloonContainer");
const confettiContainer = document.getElementById("confettiContainer");
const sparkleContainer = document.getElementById("sparkleContainer");

const balloonScreen = document.getElementById("balloonScreen");
const welcomeCard = document.getElementById("welcomeCard");

const celebrateBtn = document.getElementById("celebrateBtn");
const thanksMessage = document.getElementById("thanksMessage");

const cardSparkleContainer =
    document.getElementById("cardSparkleContainer");

const cardConfettiContainer =
    document.getElementById("cardConfettiContainer");


// BALLOON COLOURS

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


// CREATE BALLOONS

function createBalloons() {

    const totalBalloons = 150;
    const sizes = [25, 35, 45, 55, 65, 75, 85, 95];

    for (let i = 0; i < totalBalloons; i++) {

        const balloon = document.createElement("div");
        balloon.classList.add("balloon");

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

        balloon.style.animationDelay =
            (Math.random() * 4) + "s";

        balloonContainer.appendChild(balloon);

        setTimeout(() => {
            balloon.remove();
        }, (duration + 5) * 1000);
    }
}


// CREATE CONFETTI

function createConfetti(target = confettiContainer, total = 160) {

    if (!target) return;

    const colors = [
        "#ff4f81",
        "#ffcc4d",
        "#55cf83",
        "#42bde8",
        "#a17cf4",
        "#ff914d",
        "#ffffff",
        "#e7b94c"
    ];

    for (let i = 0; i < total; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "%";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.width = (5 + Math.random() * 8) + "px";

        piece.style.height = (8 + Math.random() * 12) + "px";

        piece.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        target.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 8000);
    }
}


// CREATE SPARKLES

function createSparkles(target, total = 45) {

    if (!target) return;

    // Remove previous sparkles
    target.innerHTML = "";

    const symbols = ["✦", "✧", "✨", "⋆", "❋"];

    for (let i = 0; i < total; i++) {

        const sparkle = document.createElement("span");

        sparkle.classList.add("sparkle");

        sparkle.innerHTML =
            symbols[Math.floor(Math.random() * symbols.length)];

        sparkle.style.left = Math.random() * 100 + "%";

        sparkle.style.top = Math.random() * 100 + "%";

        sparkle.style.fontSize =
            (12 + Math.random() * 20) + "px";

        sparkle.style.animationDelay =
            Math.random() * 3 + "s";

        sparkle.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        target.appendChild(sparkle);
    }
}


// START INTRO CELEBRATION

function startCelebration() {

    // First screen effects
    createBalloons();

    createConfetti(confettiContainer, 160);

    createSparkles(sparkleContainer, 65);

    // Show welcome card after 11 seconds

    setTimeout(() => {

        balloonScreen.classList.add("hide");

        welcomeCard.classList.add("show");

        // Welcome card sparkles
        createSparkles(cardSparkleContainer, 35);

    }, 11000);
}


// CELEBRATE BUTTON

celebrateBtn.addEventListener("click", function () {

    // Hide button
    celebrateBtn.style.display = "none";

    // Show thank you message
    thanksMessage.style.display = "block";

    // First confetti burst
    createConfetti(cardConfettiContainer, 250);

    // Golden sparkles
    createSparkles(cardSparkleContainer, 65);

    // Second confetti shower
    setTimeout(() => {
        createConfetti(cardConfettiContainer, 150);
    }, 1200);

    // Third confetti shower
    setTimeout(() => {
        createConfetti(cardConfettiContainer, 150);
    }, 2500);

});


// START WHEN PAGE LOADS

window.addEventListener("load", function () {

    startCelebration();

});
