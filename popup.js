document.getElementById("confirmBtn").addEventListener("click", () => {
  alert("This is an alert! It just shows a message.");
});

document.getElementById("alertBtn").addEventListener("click", () => {
  const answer = confirm("Do you want to continue.");
  const output = document.getElementById("output");

  if (answer) {
    output.textContent = "You clicked OK.";
  } else {
    output.textContent = "You clicked Cancel.";
  }
});

document.getElementById("promptBtn").addEventListener("click", () => {
  const answer = prompt("Da'Rod");
  const output = document.getElementById("output");

  if (name === null || name.trim() === "") {
    output.textContent = "No name entered.";
  } else {
    output.textContent = `Hello, ${name}!`;
  }
});
