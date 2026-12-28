
/* =====================================
   NAMRITHA - PERSONAL PORTFOLIO
   JAVASCRIPT INTERACTIONS
===================================== */

// 1. TYPING ANIMATION

const typingText = document.querySelector(".hero h2");

const roles = [
    "Computer Science Engineering Student",
    "Aspiring Cloud Engineer",
    "Software Development Enthusiast",
    "UI/UX Design Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1300;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}


// 2. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".card, .section-title, .about, .timeline-item"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 3. ACTIVE NAVIGATION HIGHLIGHT

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul li a");

function updateNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.style.color = "";

        if (link.getAttribute("href") === "#" + currentSection) {
            link.style.color = "#38bdf8";
        }

    });
}

window.addEventListener("scroll", updateNavigation);


// 4. BACK TO TOP BUTTON

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.setAttribute("aria-label", "Back to top");

topButton.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 45px;
    height: 45px;
    border: none;
    border-radius: 50%;
    background: linear-gradient(90deg, #38bdf8, #a78bfa);
    color: #080b16;
    font-size: 25px;
    font-weight: bold;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 5px 20px rgba(56,189,248,0.3);
`;

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 5. PROJECT CARD HOVER EFFECT

const projectCards = document.querySelectorAll(
    "#projects .card"
);

projectCards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transition = "0.3s ease";
    });

});


// 6. CURRENT YEAR IN FOOTER

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Namritha Sivachandran | Personal Portfolio`;
}


// 7. WELCOME CONSOLE MESSAGE

console.log(
    "%c Welcome to Namritha's Portfolio!",
    "color: #38bdf8; font-size: 18px; font-weight: bold;"
);

console.log(
    "Building Ideas. Exploring Technology. Engineering the Future."
);
