const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
const themeButton = document.querySelector(".theme-toggle");
const form = document.querySelector("#contactForm");
const status = document.querySelector("#formStatus");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  themeButton.textContent = document.body.classList.contains("light-mode") ? "☾" : "☼";
});

document.querySelector("#year").textContent = new Date().getFullYear();

form.addEventListener("submit", event => {
  event.preventDefault();
  status.className = "form-status";
  const data = new FormData(form);
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const name = String(data.get("name") || "").trim();
  const service = String(data.get("service") || "");

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || message.length < 10) {
    status.textContent = "Please complete each field with valid details. Your message should be at least 10 characters.";
    status.classList.add("error");
    return;
  }

  status.textContent = "Thanks, " + name + "! Your details passed validation. To receive real enquiries, connect this form to Formspree, Netlify Forms, or your own backend before launch.";
  status.classList.add("success");
  form.reset();
});