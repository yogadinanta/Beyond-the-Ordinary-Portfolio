/* ========================================
   HERO PARALLAX
======================================== */

const hero = document.querySelector(".hero");
const profile = document.querySelector(".profile-wrapper");
const giantText = document.querySelector(".giant-text");
const arrow = document.querySelector(".floating-arrow");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;


hero.addEventListener("mousemove", (event) => {

    const rect = hero.getBoundingClientRect();

    mouseX =
        (event.clientX - rect.left) / rect.width - 0.5;

    mouseY =
        (event.clientY - rect.top) / rect.height - 0.5;

});


hero.addEventListener("mouseleave", () => {

    mouseX = 0;
    mouseY = 0;

});


function animateParallax() {

    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;


    /* Profile */

    profile.style.transform =
        `translateX(calc(-50% + ${currentX * 15}px))
         translateY(${currentY * 8}px)`;


    /* Giant typography */

    giantText.style.transform =
        `translate(
            calc(-50% + ${currentX * -25}px),
            calc(-50% + ${currentY * -8}px)
        )`;


    /* Arrow */

    arrow.style.transform =
        `translate(
            ${currentX * 10}px,
            ${currentY * 10}px
        )`;


    requestAnimationFrame(animateParallax);
}

animateParallax();


/* ========================================
   DOCK ACTIVE STATE
======================================== */

const dockItems = document.querySelectorAll(".dock-item");

dockItems.forEach((item) => {

    item.addEventListener("click", function () {

        dockItems.forEach((element) => {
            element.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* ========================================
   ARROW HOVER
======================================== */

arrow.addEventListener("mouseenter", () => {

    arrow.style.transform =
        "scale(1.08) rotate(45deg)";

});

arrow.addEventListener("mouseleave", () => {

    arrow.style.transform = "scale(1) rotate(0deg)";

});


/* ========================================
   IMAGE LOAD EFFECT
======================================== */

const profileImage = document.querySelector(".profile-image");

if (profileImage) {

    profileImage.style.transition = "opacity 0.8s ease";

    function showProfileImage() {
        profileImage.style.opacity = "1";
    }

    // Jika gambar sudah selesai dimuat
    if (profileImage.complete && profileImage.naturalWidth > 0) {
        showProfileImage();
    } 
    else {
        // Jika masih loading
        profileImage.addEventListener("load", showProfileImage);

        // Jika gagal
        profileImage.addEventListener("error", () => {
            console.error(
                "Gambar profile gagal dimuat:",
                profileImage.src
            );
        });
    }
}

/* ========================================
   KEYBOARD SHORTCUT
======================================== */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

});


/* ========================================
   BACK TO TOP
======================================== */

const backToTop = document.querySelector(
    '.connect-footer a[href="#"]'
);

if (backToTop) {

    backToTop.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* ========================================
   MULTI LANGUAGE LOADING
======================================== */

const loader = document.getElementById("loader");
const loaderGreeting = document.getElementById("loaderGreeting");
const loaderProgress = document.getElementById("loaderProgress");


const greetings = [
    "Halo",
    "Hello",
    "Bonjour",
    "Hola",
    "Ciao",
    "Olá",
    "Hallo",
    "こんにちは",
    "안녕하세요",
    "你好",
    "مرحبا",
    "Namaste",
    "Selamat Datang"
];


let greetingIndex = 0;
let progress = 0;


/* ========================================
   SHOW GREETING
======================================== */

function showGreeting() {

    loaderGreeting.classList.remove("show");

    setTimeout(() => {

        loaderGreeting.textContent =
            greetings[greetingIndex];

        loaderGreeting.classList.add("show");

    }, 120);


    greetingIndex++;

}


/* ========================================
   START
======================================== */

showGreeting();


const greetingInterval = setInterval(() => {

    showGreeting();

    if (greetingIndex >= greetings.length) {

        clearInterval(greetingInterval);

    }

}, 280);


/* ========================================
   PROGRESS
======================================== */

const progressInterval = setInterval(() => {

    progress += Math.floor(Math.random() * 8) + 3;

    if (progress >= 100) {

        progress = 100;

        clearInterval(progressInterval);

    }

    loaderProgress.textContent =
        `${progress}%`;

}, 90);


/* ========================================
   FINISH LOADING
======================================== */

setTimeout(() => {

    loaderGreeting.classList.remove("show");

    setTimeout(() => {

        loader.classList.add("hide");

        document.body.style.overflow = "auto";

    }, 300);

}, 3900);


/* Prevent scrolling while loading */

document.body.style.overflow = "hidden";