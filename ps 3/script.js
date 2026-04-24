const toggle = document.getElementById("toggle");
const prices = document.querySelectorAll(".price");

toggle.addEventListener("change", () => {
    prices.forEach(price => {
        if (toggle.checked) {
            price.textContent = "$" + price.getAttribute("data-year");
        } else {
            price.textContent = "$" + price.getAttribute("data-month");
        }
    });
});