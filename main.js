
const menuOpen = function (navId, navMenu) {
    const menuIcon = document.querySelector(navId),
        navbar = document.querySelector(navMenu);

    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("show_menu");
    });
}
menuOpen(".nav-menu_icon", ".nav__menu");



const navMenu = function (navId, navMenu) {
    const nav = document.querySelector(navId),
        navigation = document.querySelector(navMenu);

    nav.addEventListener("click", () => {
        navigation.classList.remove("show_menu");
    });
}
navMenu(".nav_close", ".nav__menu");



// Remove Menu Mobile
const navLinks = document.querySelectorAll(".nav__link");

function linkAction() {
    // Remove menu mobile
    const navMenu = document.querySelector(".nav__menu")
    navMenu.classList.remove('show_menu');
}

navLinks.forEach(n => n.addEventListener('click', linkAction));


function scrollUP() {
    const scrollup = document.getElementById('scroll-up');

    if (this.scrollY >= 700) {
        scrollup.classList.add("show-scroll")
    } else {
        scrollup.classList.remove("show-scroll")
    }
}
window.addEventListener("scroll", scrollUP);

