const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const modal = document.querySelector("#admissionModal");
const closeButton = document.querySelector(".modal-close");
const form = document.querySelector("#admissionForm");

document.querySelectorAll("[data-open-admission]").forEach((button) => {
  button.addEventListener("click", () => {
    if (typeof modal.showModal === "function") {
      modal.showModal();
    }
  });
});

closeButton?.addEventListener("click", () => modal.close());

modal?.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
    event.clientY >= rect.top && event.clientY <= rect.bottom;
  if (!inside) modal.close();
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const success = form.querySelector(".form-success");
  success.textContent = "Merci ! Votre demande a bien été envoyée.";
  form.reset();
});