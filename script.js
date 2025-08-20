const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let current = "0";
let operator = null;
let firstOperand = null;
let waitingForSecondOperand = false;

function updateDisplay() {
  display.textContent = current;
}

function inputDigit(digit) {
  if (waitingForSecondOperand) {
    current = digit;
    waitingForSecondOperand = false;
  } else {
    current = current === "0" ? digit : current + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (!current.includes(".")) {
    current += ".";
    updateDisplay();
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(current);

  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  if (firstOperand === null) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = calculate(firstOperand, inputValue, operator);
    current = String(result);
    firstOperand = result;
  }

  waitingForSecondOperand = true;
  operator = nextOperator;
  updateDisplay();
}

function calculate(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b !== 0 ? a / b : "Error";
    default: return b;
  }
}

function clear() {
  current = "0";
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
  updateDisplay();
}

function backspace() {
  if (current.length > 1) {
    current = current.slice(0, -1);
  } else {
    current = "0";
  }
  updateDisplay();
}

buttons.forEach(button => {
  if (button.classList.contains("digit")) {
    button.addEventListener("click", () => {
      if (button.textContent === ".") {
        inputDecimal();
      } else {
        inputDigit(button.textContent);
      }
    });
  }

  if (button.classList.contains("operator")) {
    button.addEventListener("click", () => handleOperator(button.dataset.op));
  }

  if (button.classList.contains("equal")) {
    button.addEventListener("click", () => {
      if (operator) {
        const result = calculate(firstOperand, parseFloat(current), operator);
        current = String(result);
        operator = null;
        firstOperand = null;
        updateDisplay();
      }
    });
  }

  if (button.dataset.action === "clear") {
    button.addEventListener("click", clear);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key >= "0" && e.key <= "9") inputDigit(e.key);
  if (e.key === ".") inputDecimal();
  if (["+", "-", "*", "/"].includes(e.key)) handleOperator(e.key);
  if (e.key === "Enter" || e.key === "=") {
    if (operator) {
      const result = calculate(firstOperand, parseFloat(current), operator);
      current = String(result);
      operator = null;
      firstOperand = null;
      updateDisplay();
    }
  }
  if (e.key === "Backspace") backspace();
  if (e.key === "Escape" || e.key.toLowerCase() === "c") clear();
});
