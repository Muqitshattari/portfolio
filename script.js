// ==============================
// Smooth Active Navigation
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ==============================
// Typing Effect
// ==============================

const text = [
    "Python Developer",
    "Data Analyst",
    "Salesforce Marketing Cloud Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];

    letter = currentText.slice(0, ++index);

    document.querySelector(".hero h2").textContent = letter;

    if (letter.length === currentText.length) {

        count++;

        index = 0;

        setTimeout(type, 1500);

    } else {

        setTimeout(type, 100);

    }

})();


// ==============================
// Reveal Animation
// ==============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll("section").forEach(sec => {

    sec.classList.add("hidden");

    observer.observe(sec);

});


// ==============================
// Back To Top Button
// ==============================

const button = document.createElement("button");

button.innerHTML = "↑";

button.id = "topBtn";

document.body.appendChild(button);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        button.style.display = "block";

    } else {

        button.style.display = "none";

    }

});

button.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ==============================
// Scroll Progress Bar
// ==============================

const progress = document.createElement("div");

progress.id = "progressBar";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const height = document.documentElement.scrollHeight - window.innerHeight;

    const scrolled = (window.scrollY / height) * 100;

    progress.style.width = scrolled + "%";

});


// ==============================
// Hero Image Rotation
// ==============================

const profile = document.querySelector(".hero-image img");

profile.addEventListener("mousemove", () => {

    profile.style.transform = "rotate(3deg) scale(1.05)";

});

profile.addEventListener("mouseleave", () => {

    profile.style.transform = "rotate(0deg) scale(1)";

});


// ==============================
// Project Card Hover Animation
// ==============================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// ==============================
// Console Message
// ==============================

console.log("Portfolio Developed by Muqit Shattari");