AOS.init({
  duration: 800,
  once: true
});

const scrollDownBtn = document.getElementById("scrollDownBtn");
const burgersSection = document.getElementById("burgers");

scrollDownBtn.addEventListener("click", () => {
  burgersSection.scrollIntoView({ behavior: "smooth" });
});

const form = document.querySelector(".form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Заявка отправлена ✅");
  form.reset();
});
