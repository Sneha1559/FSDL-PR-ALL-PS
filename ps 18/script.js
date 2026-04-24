let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Load notes on page load
window.onload = function () {
    displayNotes();
};

// Add note
function addNote() {
    let input = document.getElementById("noteInput");
    let noteText = input.value.trim();

    if (noteText === "") {
        alert("Please enter a note!");
        return;
    }

    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";
    displayNotes();
}

// Display notes
function displayNotes() {
    let container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach((note, index) => {
        let div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            ${note}
            <button class="delete-btn" onclick="deleteNote(${index})">X</button>
        `;

        container.appendChild(div);
    });
}

// Delete note
function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}