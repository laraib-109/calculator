let box = document.getElementById("box");
let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    let value = button.textContent;

    if (value === "AC") {
      box.value = "";
    } 
    else if (value === "=") {
      try {
        box.value = eval(box.value); 
      } catch {
        box.value = "Error";
      }
    } 
    else if (value === "⌫") {
      box.value = box.value.slice(0, -1);
    } 
    else {
      box.value += value;
    }
  });
});
