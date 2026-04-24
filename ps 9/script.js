const list = document.getElementById("list");
let draggedItem = null;
// Select all list items
const items = document.querySelectorAll("li");

items.forEach(item => {

    // When drag starts
    item.addEventListener("dragstart", () => {
        draggedItem = item;
        item.classList.add("dragging");
    });

    // When drag ends
    item.addEventListener("dragend", () => {
        draggedItem = null;
        item.classList.remove("dragging");
    });

    // Allow dropping
    item.addEventListener("dragover", (e) => {
        e.preventDefault(); // VERY IMPORTANT
    });

    // When item is dropped
    item.addEventListener("drop", () => {
        if (draggedItem !== item) {
            list.insertBefore(draggedItem, item);
        }
    });
});