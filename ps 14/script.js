function getInput() {
  return document.getElementById("inputText").value;
}

function display(result) {
  document.getElementById("result").innerText = result;
}

function reverseText() {
  let text = getInput();
  let reversed = text.split("").reverse().join("");
  display("Reversed: " + reversed);
}

function toUpper() {
  let text = getInput();
  display("Uppercase: " + text.toUpperCase());
}

function toLower() {
  let text = getInput();
  display("Lowercase: " + text.toLowerCase());
}

function getLength() {
  let text = getInput();
  display("Length: " + text.length);
}