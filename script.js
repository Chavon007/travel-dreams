const menuBtn = document.getElementById("meun-btn");
const navLinks = document.getElementById("nav_links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});
window.onload = function () {
  const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
  };
  const sr = ScrollReveal();

  sr.reveal(".header_container h1", {
    ...scrollRevealOption,
  });
  sr.reveal(".header_container p", {
    ...scrollRevealOption,
    delay: 500,
  });
  sr.reveal(".header_container form", {
    ...scrollRevealOption,
    delay: 1000,
  });

  sr.reveal(".feature_card", {
    duration: 1000,
    interval: 500,
  });

  sr.reveal(".destination_card", {
    ...scrollRevealOption,
    interval: 500,
  });

  sr.reveal(".package_card", {
    ...scrollRevealOption,
    interval: 500,
  });

  sr.reveal(".swiper-slide", {
    ...scrollRevealOption,
    interval: 500,
  });

  sr.reveal(".subscribe_container", {
    ...scrollRevealOption,
    interval: 500,
  });

  sr.reveal(".footer_container", {
    ...scrollRevealOption,
    interval: 500,
  });
};

const mySwiper = new Swiper(".swiper", {
  slidesPerView: "auto",
  spaceBetween: 20,
  pagination: {
    el: ".swiper-pagination",
  },
});
