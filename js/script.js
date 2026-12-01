// Toggle class active 
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

const closeMenu = () => {
    navbarNav.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
};

// Hamburger menu di klik
hamburger.onclick = (event) => {
    event.preventDefault();
    const isOpen = navbarNav.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(isOpen));
};

// Close the mobile menu after choosing a destination or clicking outside it.
navbarNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

document.addEventListener("click", function (e) {
    if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
        closeMenu();
    }
});