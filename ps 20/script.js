// Select the form
const form = document.querySelector("form");

// Add submit event
form.addEventListener("submit", function(event) {
    event.preventDefault(); // stop page reload

    // Get input values
    const name = document.querySelector("input[type='text']").value.trim();
    const email = document.querySelector("input[type='email']").value.trim();
    const gender = document.querySelector("input[name='gender']:checked");
    const course = document.querySelector("select").value;
    const address = document.querySelector("textarea").value.trim();

    // Simple validation
    if (!name || !email || !gender || course === "Select Course" || !address) {
        alert("Please fill all fields properly!");
        return;
    }

    // Success popup
    alert("Registration Successful 🎉");

    // Reset form after submission
    form.reset();
});