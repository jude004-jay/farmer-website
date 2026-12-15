// Filter buttons
document.querySelectorAll("[data-filter]").forEach(function (button) {
  button.addEventListener("click", function () {
    const choice = button.dataset.filter;
    document.querySelectorAll(".product").forEach(function (card) {
      card.hidden = choice !== "all" && card.dataset.type !== choice;
    });
  });
});

// Basket counter
let count = 0;
document.querySelectorAll(".add").forEach(function (button) {
  button.addEventListener("click", function () {
    count = count + 1;
    document.getElementById("count").textContent = count;
  });
});

// Favourite hearts
document.querySelectorAll(".heart").forEach(function (heart) {
  heart.addEventListener("click", function () {
    const liked = heart.textContent === "♡";
    heart.textContent = liked ? "♥" : "♡";
    heart.setAttribute("aria-pressed", liked);
  });
});

// Newsletter sign-up
document.getElementById("signup")?.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("message").textContent = "Thank you! (Demo only: nothing is sent yet.)";
  event.target.reset();
});

// Farm search
document.getElementById("search")?.addEventListener("input", function (event) {
  const words = event.target.value.toLowerCase();
  document.querySelectorAll(".farmers article").forEach(function (farm) {
    farm.hidden = !farm.textContent.toLowerCase().includes(words);
  });
});

// Contact form validation
document.getElementById("contact-form")?.addEventListener("submit", function (event) {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("msg").value.trim();
  let problem = "";

  if (name === "") problem = "Please enter your name.";
  else if (!/^\S+@\S+\.\S+$/.test(email)) problem = "Please enter a valid email.";
  else if (message.length < 10) problem = "Your message needs at least 10 characters.";

  document.getElementById("error").textContent = problem;
  if (problem) event.preventDefault();
});

// Mobile menu
document.querySelector(".menu-button")?.addEventListener("click", function (event) {
  const open = document.querySelector("nav").classList.toggle("open");
  event.target.setAttribute("aria-expanded", open);
});