// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector("#navbar ul");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("show");
});

// Simple Form Validation
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", e => {
    const inputs = form.querySelectorAll("input[required], select[required]");
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        alert("Please fill out: " + input.previousElementSibling.innerText);
        valid = false;
      }
    });
    if (!valid) e.preventDefault();
  });
});


