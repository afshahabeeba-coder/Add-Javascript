// 1. Dark / light mode
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

// 2. Contact form email check
const form = document.getElementById("contactForm");
const email = document.getElementById("email");
const emailError = document.getElementById("emailError");
const success = document.getElementById("success");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const value = email.value.trim();
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  emailError.textContent = "";
  success.textContent = "";

  if (value === "") {
    emailError.textContent = "Please enter your email.";
  } else if (!pattern.test(value)) {
    emailError.textContent = "Please enter a valid email, e.g. name@example.com.";
  } else {
    success.textContent = "Your email looks good!";
  }
});

// 3. Back to top button
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", function () {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
