function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let branch = document.getElementById("branch").value;

    if (name === "" || roll === "" || branch === "") {
        alert("Fill all fields");
        return;
    }

    let li = document.createElement("li");
    li.textContent = name + " | " + roll + " | " + branch;

    document.getElementById("studentList").appendChild(li);

    // clear input
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("branch").value = "";
}