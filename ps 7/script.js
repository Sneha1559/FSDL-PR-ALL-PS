function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

function toggleDropdown(e) {
  e.preventDefault();
  document.querySelector(".dropdown").classList.toggle("active");
}