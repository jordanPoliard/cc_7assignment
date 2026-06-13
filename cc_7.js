const input = document.getElementById("headlineInput");
const button = document.getElementById("updateBtn");
const headline = document.getElementById("cta");

button.addEventListener("click", function() {
  headline.textContent = input.value;
});