/* =====================================================
   TYPING EFFECT
===================================================== */

const typingText = document.querySelector(".typing");

const words = [
    "Software Developer",
    "AI/ML Developer",
    "Python Developer",
    "Full Stack Developer",
    "UI/UX Designer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingText.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typingEffect, 1200);

            return;

        }

    } else {

        typingText.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;

        }

    }

    setTimeout(typingEffect, deleting ? 50 : 120);

}

typingEffect();

/* =====================================================
   STICKY NAVBAR
===================================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(8,18,31,.95)";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.3)";

    }

    else {

        header.style.background = "rgba(8,18,31,.85)";
        header.style.boxShadow = "none";

    }

});

/* =====================================================
   MOBILE MENU
===================================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});

/* =====================================================
   SMOOTH SCROLL
===================================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/* =====================================================
   ACTIVE NAVIGATION
===================================================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (window.scrollY >= top) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});
/* =====================================================
   ANIMATED COUNTERS
===================================================== */

const counters = document.querySelectorAll(".stat-box h1");

let counterStarted = false;

function runCounters() {

    if (counterStarted) return;

    const statsSection = document.querySelector("#stats");

    if (!statsSection) return;

    const position = statsSection.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target = parseInt(counter.innerText);

            let count = 0;

            const increment = Math.ceil(target / 50);

            const updateCounter = () => {

                count += increment;

                if (count >= target) {

                    counter.innerText = target + "+";

                } else {

                    counter.innerText = count + "+";

                    requestAnimationFrame(updateCounter);

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener("scroll", runCounters);

/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements = document.querySelectorAll(
    ".project-card,.skill-card,.timeline-item,.certificate-card,.education-card,.contact-card,.stat-box,.about-content"
);

function revealOnScroll() {

    revealElements.forEach(item => {

        const position = item.getBoundingClientRect().top;

        if (position < window.innerHeight - 120) {

            item.classList.add("fade-up");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* =====================================================
   CONTACT FORM
===================================================== */

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                input.style.border = "2px solid red";

                valid = false;

            } else {

                input.style.border = "2px solid #00c6ff";

            }

        });

        if (valid) {

            alert("Thank you! Your message has been received.");

            form.reset();

        }

    });

}

/* =====================================================
   BACK TO TOP BUTTON
===================================================== */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

Object.assign(topBtn.style, {
    position: "fixed",
    right: "25px",
    bottom: "25px",
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    border: "none",
    background: "#00c6ff",
    color: "#08121f",
    fontSize: "24px",
    cursor: "pointer",
    display: "none",
    zIndex: "999",
    boxShadow: "0 10px 25px rgba(0,198,255,.3)"
});

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* =====================================================
   CURRENT YEAR IN FOOTER (OPTIONAL)
===================================================== */

const footerText = document.querySelector("footer p:last-child");

if (footerText) {

    footerText.innerHTML =
        `© ${new Date().getFullYear()} Shamili V. All Rights Reserved.`;

}

/* =====================================================
   LOADING ANIMATION
===================================================== */

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    document.body.style.transition = "opacity .8s ease";

    setTimeout(() => {

        document.body.style.opacity = "1";

    }, 100);

});

/* =====================================================
   IMAGE HOVER EFFECT
===================================================== */

const images = document.querySelectorAll(".project-card img");

images.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.filter = "brightness(1.1)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.filter = "brightness(1)";

    });

});

/* =====================================================
   CONSOLE MESSAGE
===================================================== */

console.log(`
=========================================
   Welcome to Shamili V Portfolio
=========================================
Software Developer
AI / ML Enthusiast
Full Stack Developer
=========================================
`);