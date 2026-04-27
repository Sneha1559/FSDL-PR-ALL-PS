function showMsg(event){
    event.preventDefault(); // stop page reload
    alert("Registered!");
    // clear form
    document.querySelector("form").reset();
}