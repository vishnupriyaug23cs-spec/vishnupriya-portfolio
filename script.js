
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}
document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");

  alert("Menu Found: " + (menuBtn !== null));
  alert("Nav Found: " + (navLinks !== null));

  menuBtn.addEventListener("click", function () {
    alert("Clicked");
    navLinks.classList.toggle("active");
  });
});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach((item) => {
    let top = item.getBoundingClientRect().top;

    let windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      item.classList.add("show");
    }
  });
});

