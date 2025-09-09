const display = document.getElementById("display");

// Insert number/operator
function insert(value) {
  display.value += value;
}

// Insert function like sin(), cos()
function insertFunc(func) {
  display.value += func;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Calculate result
function calculate() {
  try {
    const result = eval(display.value);
    display.value = result;
  } catch (error) {
    display.value = "Error";
  }
}
