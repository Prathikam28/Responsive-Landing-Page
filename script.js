window.addEventListener("scroll", function () {

    const navbar = document.querySelector("nav");

    navbar.classList.toggle("scrolling", window.scrollY > 50);

});