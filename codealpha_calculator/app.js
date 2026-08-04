let display = document.getElementById("display");
let currentInput = "0";
let justCalculated = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function appendValue(val) {
  // agar abhi calculate hua tha aur user number daal raha hai to naya start karo
  if (justCalculated) {
    if (!isNaN(val) || val === ".") {
      currentInput = "";
    }
    justCalculated = false;
  }

  if (currentInput === "0" && val !== ".") {
    currentInput = val;
  } else {
    currentInput += val;
  }

  updateDisplay();
}

function clearDisplay() {
  currentInput = "0";
  justCalculated = false;
  updateDisplay();
}

function deleteLast() {
  if (currentInput.length > 1) {
    currentInput = currentInput.slice(0, -1);
  } else {
    currentInput = "0";
  }
  updateDisplay();
}

function calculate() {
  try {
    // sirf allowed characters check kar rahe hain safety ke liye
    if (/[^0-9+\-*/.]/.test(currentInput)) {
      currentInput = "Error";
    } else {
      let result = eval(currentInput);
      currentInput = String(result);
    }
  } catch (e) {
    currentInput = "Error";
  }
  justCalculated = true;
  updateDisplay();
}

// keyboard support
document.addEventListener("keydown", function (e) {
  if (!isNaN(e.key) || e.key === ".") {
    appendValue(e.key);
  } else if (["+", "-", "*", "/"].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
