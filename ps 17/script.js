filterSelection("all");

function filterSelection(c) {
    document.querySelectorAll(".product").forEach(p =>
        p.style.display =
            (c === "all" || p.classList.contains(c)) ? "block" : "none"
    );
}