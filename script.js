
const balloonContainer = document.getElementById("balloonContainer");
const confettiContainer = document.getElementById("confettiContainer");
const sparkleContainer = document.getElementById("sparkleContainer");

const balloonScreen = document.getElementById("balloonScreen");
const welcomeCard = document.getElementById("welcomeCard");

const celebrateBtn = document.getElementById("celebrateBtn");
const thanksMessage = document.getElementById("thanksMessage");

const heartContainer = document.getElementById("heartContainer");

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

    // Clear old sparkles to prevent unlimited buildup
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


// START CELEBRATION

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


// CREATE FLYING HEARTS

function createHearts() {

    const hearts = [
        "❤️",
        "💖",
        "💕",
        "💗",
        "💝",
        "💓"
    ];

    for (let i = 0; i < 35; i++) {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        heart.innerHTML =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.animationDelay =
            Math.random() * 1.5 + "s";

        heart.style.fontSize =
            (20 + Math.random() * 25) + "px";

        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}


// CELEBRATE BUTTON


celebrateBtn.addEventListener("click", function () {

    celebrateBtn.style.display = "none";

    thanksMessage.style.display = "block";

    // Confetti burst
    createConfetti(cardConfettiContainer, 250);

    // Sparkling golden stars
    createSparkles(cardSparkleContainer, 65);

    // Second confetti shower
    setTimeout(() => {
        createConfetti(cardConfettiContainer, 150);
    }, 1200);

    // Third celebration shower
    setTimeout(() => {
        createConfetti(cardConfettiContainer, 150);
    }, 2500);

});



// START WHEN PAGE LOADS

window.addEventListener("load", function () {

    startCelebration();

});
