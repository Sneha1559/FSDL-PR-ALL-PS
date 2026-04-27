const searchBox = document.getElementById("searchBox");
const tableRows = document.querySelectorAll("#glossaryTable tbody tr");

searchBox.addEventListener("keyup", function () {
    let searchValue = searchBox.value.toLowerCase();

    tableRows.forEach(row => {
        let text = row.textContent.toLowerCase();

        if (text.includes(searchValue)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    })
    ;
});