filterSelection("all");

function filterSelection(c) {
    document.querySelectorAll(".box").forEach(b =>
        b.style.display =
            (c === "all" || b.classList.contains(c)) ? "block" : "none"
    );
}