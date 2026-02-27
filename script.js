// =====================================================
// PORTFOLIO JAVASCRIPT - PREMIUM DARK VERSION
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    // =============================================
    // Smooth Scroll for Navigation
    // =============================================

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetID = this.getAttribute("href");
            const targetSection = document.querySelector(targetID);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // =============================================
    // Active Navigation Highlight on Scroll
    // =============================================

    const sections = document.querySelectorAll("section");

    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }
        });
    });


    // =============================================
    // Scroll Reveal Animation
    // =============================================

    const revealElements = document.querySelectorAll(
        ".card, .project-card, .skills span"
    );

    function revealOnScroll() {
        const windowHeight = window.innerHeight;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                el.classList.add("show");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();


    // =============================================
    // Typing Effect for Hero Text
    // =============================================

    const heroText = document.querySelector("header p");

    if (heroText) {
        const originalText = heroText.innerText;
        heroText.innerText = "";

        let index = 0;

        function typeEffect() {
            if (index < originalText.length) {
                heroText.innerText += originalText.charAt(index);
                index++;
                setTimeout(typeEffect, 40);
            }
        }

        typeEffect();
    }


    // =============================================
    // Back to Top Button
    // =============================================

    const topButton = document.createElement("button");
    topButton.innerHTML = "↑";
    topButton.classList.add("top-btn");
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


    // =============================================
    // Navbar Background Change on Scroll
    // =============================================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "#0d0d1a";
            navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,0.5)";
        } else {
            navbar.style.background = "#141427";
            navbar.style.boxShadow = "none";
        }
    });


    // =============================================
    // Button Ripple Effect (For Project Links)
    // =============================================

    const buttons = document.querySelectorAll(".project-links a");

    buttons.forEach(button => {
        button.addEventListener("click", function (e) {
            const circle = document.createElement("span");
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - this.offsetLeft - radius}px`;
            circle.style.top = `${e.clientY - this.offsetTop - radius}px`;
            circle.classList.add("ripple");

            const ripple = this.getElementsByClassName("ripple")[0];

            if (ripple) {
                ripple.remove();
            }

            this.appendChild(circle);
        });
    });


    // =============================================
    // Section Fade-In Animation
    // =============================================

    const allSections = document.querySelectorAll(".section");

    function fadeInSections() {
        const triggerBottom = window.innerHeight * 0.85;

        allSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerBottom) {
                section.style.opacity = "1";
                section.style.transform = "translateY(0)";
            }
        });
    }

    // Initial style
    allSections.forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(40px)";
        section.style.transition = "all 0.8s ease";
    });

    window.addEventListener("scroll", fadeInSections);
    fadeInSections();

});