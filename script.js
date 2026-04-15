/*// Navbar scroll effect
window.addEventListener("scroll", () => {
  let nav = document.getElementById("navbar");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Change page color on scroll
let sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY;

  sections.forEach(section => {
    let top = section.offsetTop - 100;
    let height = section.offsetHeight;

    if (scrollPos >= top && scrollPos < top + height) {
      document.body.style.background = window.getComputedStyle(section).backgroundColor;
    }
  });
});*/



// Select elements
const navbar = document.getElementById("navbar");
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY;

  // Navbar scroll color
  navbar.classList.toggle("scrolled", scrollPos > 50);

  // Section background + active link
  sections.forEach(section => {
    let top = section.offsetTop - 100;
    let height = section.offsetHeight;
    let id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      // Change background
      document.body.style.background =
        window.getComputedStyle(section).backgroundColor;

      // Active link highlight
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + id) {
          link.classList.add("active");
        }
      });
    }
  });
});