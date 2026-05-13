const burger = document.querySelector("#burger");
const nav = document.querySelector("#nav");
const navLinks = document.querySelectorAll(".nav-link");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
  document.body.classList.toggle("menu-open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    nav.classList.remove("active");
    document.body.classList.remove("menu-open");
  });
});

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

reveals.forEach((el) => observer.observe(el));
const servicesTrack = document.querySelector(".services-track");
const serviceCards = document.querySelectorAll(".service-card");
const servicePrev = document.querySelector(".service-prev");
const serviceNext = document.querySelector(".service-next");

let serviceIndex = 0;

function getVisibleCards() {
  return window.innerWidth <= 998 ? 1 : 3;
}

function updateServicesSlider() {
  if (!servicesTrack || !serviceCards.length) return;

  const gap = 24;
  const cardWidth = serviceCards[0].offsetWidth + gap;
  const maxIndex = serviceCards.length - getVisibleCards();

  if (serviceIndex > maxIndex) serviceIndex = maxIndex;
  if (serviceIndex < 0) serviceIndex = 0;

  servicesTrack.style.transform = `translateX(-${serviceIndex * cardWidth}px)`;
}

serviceNext?.addEventListener("click", () => {
  const maxIndex = serviceCards.length - getVisibleCards();

  serviceIndex = serviceIndex >= maxIndex ? 0 : serviceIndex + 1;
  updateServicesSlider();
});

servicePrev?.addEventListener("click", () => {
  const maxIndex = serviceCards.length - getVisibleCards();

  serviceIndex = serviceIndex <= 0 ? maxIndex : serviceIndex - 1;
  updateServicesSlider();
});

window.addEventListener("resize", updateServicesSlider);
updateServicesSlider();

const modalButtons = document.querySelectorAll(".modal-open");
const modalCloseButtons = document.querySelectorAll(".modal-close");

modalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const modalId = button.dataset.modal;
    const modal = document.getElementById(modalId);

    modal?.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

modalCloseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.classList.remove("active");
    });

    document.body.style.overflow = "";
  });
});
