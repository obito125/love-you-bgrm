const scene2 = document.getElementById("scene2");
const scene3 = document.getElementById("scene3");
const scene4 = document.getElementById("scene4");
const scene5 = document.getElementById("scene5");

const mainContainer = document.querySelector(".container");

const enterBtn = document.getElementById("enterBtn");
const continueBtn = document.getElementById("continueBtn");
const nextBtn = document.getElementById("nextBtn");
const birthdayBtn = document.getElementById("birthdayBtn");

const letterBtn = document.getElementById("letterBtn");
const letterModal = document.getElementById("letterModal");
const closeLetter = document.getElementById("closeLetter");

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

/* MUSIC BUTTON */



/* ENTER BUTTON */

enterBtn.addEventListener("click", () => {

    mainContainer.style.display = "none";
    scene2.style.display = "flex";

    if (bgMusic) {

        bgMusic.play()
            .then(() => {
                musicBtn.innerHTML = "🔊";
            })
            .catch(err => {
                console.log("Autoplay blocked:", err);
            });

    }

});

/* SCENE NAVIGATION */

continueBtn.addEventListener("click", () => {
    scene2.style.display = "none";
    scene3.style.display = "flex";
});

nextBtn.addEventListener("click", () => {
    scene3.style.display = "none";
    scene4.style.display = "flex";
});

birthdayBtn.addEventListener("click", () => {

    scene4.style.display = "none";
    scene5.style.display = "flex";

    const target = document.getElementById("typingName");

    if (target) {
        target.innerHTML = "Vennela 💖";
    }

    if (typeof confetti === "function") {

        confetti({
            particleCount: 200,
            spread: 180,
            origin: { y: 0.6 }
        });

        setInterval(() => {

            confetti({
                particleCount: 40,
                spread: 70,
                startVelocity: 20,
                origin: {
                    x: Math.random(),
                    y: Math.random() * 0.5
                }
            });

        }, 3000);

    }

});

/* LETTER */

if (letterBtn && letterModal) {

    letterBtn.addEventListener("click", () => {

        letterModal.style.display = "flex";
        typeLetter();

    });

}

if (closeLetter && letterModal) {

    closeLetter.addEventListener("click", () => {

        letterModal.style.display = "none";

    });

}

/* BACK BUTTONS */

document.getElementById("backTo1").onclick = function () {

    scene2.style.display = "none";
    mainContainer.style.display = "block";

};

document.getElementById("backTo2").onclick = function () {

    scene3.style.display = "none";
    scene2.style.display = "flex";

};

document.getElementById("backTo3").onclick = function () {

    scene4.style.display = "none";
    scene3.style.display = "flex";

};

document.getElementById("backTo4").onclick = function () {

    scene5.style.display = "none";
    scene4.style.display = "flex";

};

/* SPARKLES */

console.log("WORKING");

document.addEventListener("click", (e) => {

    const sparkles = document.getElementById("sparkles");

    const icons = [
        "💖",
        "💕",
        "✨",
        "🌸"
    ];

    for (let i = 0; i < 6; i++) {

        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle");

        sparkle.innerHTML =
            icons[Math.floor(Math.random() * icons.length)];

        sparkle.style.left =
            (e.clientX + (Math.random() * 60 - 30)) + "px";

        sparkle.style.top =
            (e.clientY + (Math.random() * 60 - 30)) + "px";

        sparkles.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1000);

    }

});

/* LETTER TYPING */

function typeLetter() {

    const target =
        document.getElementById("letterText");

    const message = `

Dear Vennela 💖

I made this little website just for you.

Naaku Nuvantey Pranam Nikosam Yedhaina Kosukunta.

Naaku Ni Smile ayina Ni Voice Ayina Viney Mathuga Vuntundhi.

Ni Photo chupivaka pothey naa Thammudu Asal Nidhra Podu Telsa.

Manam Kalavamani Nak Telsu Kanisam Ni Photos Ani Snap lo Pedthavani.

Happy Ga Feel Avutha Once Again.

Happy Birthday Vennela 🌸

— Vikram ❤️

`;

    target.innerHTML = "";

    let i = 0;

    const interval = setInterval(() => {

        target.innerHTML += message.charAt(i);

        i++;

        if (i >= message.length) {

            clearInterval(interval);

        }

    }, 30);

}
