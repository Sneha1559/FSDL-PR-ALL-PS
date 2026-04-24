const nameInput = document.getElementById("name");
const bioInput = document.getElementById("bio");
const imgInput = document.getElementById("img");

const pname = document.getElementById("pname");
const pbio = document.getElementById("pbio");
const pimg = document.getElementById("pimg");

// Name update
nameInput.addEventListener("input", () => {
  pname.textContent = nameInput.value || "Your Name";
});

// Bio update
bioInput.addEventListener("input", () => {
  pbio.textContent = bioInput.value || "Your Bio";
});

// Image update
imgInput.addEventListener("input", () => {
  pimg.src = imgInput.value || "https://via.placeholder.com/120";
});