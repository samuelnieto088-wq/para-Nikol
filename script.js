let messages = [
    "Nikol, eres una persona increíble 💗",
    "Me haces sentir muy feliz cada día 💕",
    "Tu sonrisa ilumina todo 💞",
    "Me encanta hablar contigo 💘",
    "Eres especial para mí, de verdad 💓"
];

let index = 0;

function changeMessage() {
    const text = document.getElementById("loveText");
    index = (index + 1) % messages.length;
    text.textContent = messages[index];
}

// Animación de corazones
function createHeart() {
    const heartsContainer = document.querySelector(".hearts");
    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 2 + 3) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);
