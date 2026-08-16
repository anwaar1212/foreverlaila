/*==========================================
 Forever Laila ❤️
 Floating Hearts
==========================================*/

const heartsContainer = document.getElementById("hearts-container");

const heartIcons = [
    "❤️",
    "💖",
    "💕",
    "💗",
    "💘",
    "💝"
];

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML =
        heartIcons[
            Math.floor(Math.random() * heartIcons.length)
        ];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 25 + 20 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 6 + "s";

    heart.style.opacity =
        Math.random() * .6 + .4;

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 12000);

}

setInterval(createHeart, 450);
/*==========================================
 Cursor Hearts
==========================================*/

document.addEventListener("mousemove", function (e) {

    const heart = document.createElement("div");

    heart.innerHTML = "❤";

    heart.style.position = "fixed";

    heart.style.left = e.clientX + "px";

    heart.style.top = e.clientY + "px";

    heart.style.fontSize = "16px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "9999";

    heart.style.color = "#ff4d8d";

    heart.style.transition = "1s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.transform =
            "translateY(-40px) scale(0)";

        heart.style.opacity = "0";

    }, 20);

    setTimeout(() => {

        heart.remove();

    }, 1000);

});
/*==========================================
 Heart Explosion
==========================================*/

document.addEventListener("click", function (e) {

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";

        heart.style.left = e.clientX + "px";

        heart.style.top = e.clientY + "px";

        heart.style.pointerEvents = "none";

        heart.style.fontSize = "20px";

        heart.style.zIndex = "99999";

        document.body.appendChild(heart);

        const angle = Math.random() * 360;

        const distance = Math.random() * 180 + 50;

        const x =
            Math.cos(angle * Math.PI / 180) * distance;

        const y =
            Math.sin(angle * Math.PI / 180) * distance;

        requestAnimationFrame(() => {

            heart.style.transition =
                "1.2s ease-out";

            heart.style.transform =
                `translate(${x}px,${y}px) scale(0) rotate(720deg)`;

            heart.style.opacity = "0";

        });

        setTimeout(() => {

            heart.remove();

        }, 1300);

    }

});
/*==========================================
 Falling Roses
==========================================*/

const roses = [
    "🌹",
    "🌸",
    "🌺",
    "🌷"
];

function createRose() {

    const rose = document.createElement("div");

    rose.innerHTML =
        roses[
            Math.floor(Math.random() * roses.length)
        ];

    rose.style.position = "fixed";

    rose.style.left =
        Math.random() * 100 + "%";

    rose.style.top = "-50px";

    rose.style.fontSize =
        Math.random() * 20 + 20 + "px";

    rose.style.pointerEvents = "none";

    rose.style.zIndex = "2";

    rose.style.transition = "10s linear";

    document.body.appendChild(rose);

    requestAnimationFrame(() => {

        rose.style.transform =
            `translateY(${window.innerHeight + 100}px)
             rotate(${Math.random() * 720}deg)`;

        rose.style.opacity = ".2";

    });

    setTimeout(() => {

        rose.remove();

    }, 10000);

}

setInterval(createRose, 2200);
/*==========================================
 Love Words
==========================================*/

const words = [

"Love",

"Forever",

"Laila",

"My Heart",

"Soulmate",

"Always",

"❤️"

];

function floatingWord() {

    const word = document.createElement("div");

    word.innerHTML =
        words[
            Math.floor(Math.random() * words.length)
        ];

    word.style.position = "fixed";

    word.style.left =
        Math.random() * 90 + "%";

    word.style.bottom = "0";

    word.style.fontWeight = "bold";

    word.style.color = "#ff4d8d";

    word.style.opacity = ".35";

    word.style.pointerEvents = "none";

    word.style.fontSize = "18px";

    word.style.transition = "8s linear";

    document.body.appendChild(word);

    requestAnimationFrame(() => {

        word.style.transform =
            "translateY(-110vh)";

        word.style.opacity = "0";

    });

    setTimeout(() => {

        word.remove();

    }, 8000);

}

setInterval(floatingWord, 3500);
/*==========================================
 Hero Heart Pulse
==========================================*/

const logo = document.querySelector(".logo");

setInterval(() => {

    logo.classList.add("heartbeat");

    setTimeout(() => {

        logo.classList.remove("heartbeat");

    }, 1500);

}, 4000);
