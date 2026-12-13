const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keys = document.querySelector(".keys");

const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
const MAX_DIGITS = 12;
const DIVIDE_ERROR = "Can't ÷ by 0";

let current = "0";         // number being typed ("" = waiting for the next one)
let previous = "";         // first number of the calculation
let operator = null;       // pending operator: + - * /
let expression = "";       // small line on the screen
let justEvaluated = false; // true right after "="

function clearAll() {
  current = "0";
  previous = "";
  operator = null;
  expression = "";
  justEvaluated = false;
}

function inputNumber(digit) {
  if (justEvaluated) clearAll();
  if (current.length >= MAX_DIGITS) return;
  current = current === "0" ? digit : current + digit;
}

function inputDecimal() {
  if (justEvaluated) clearAll();
  if (current === "") current = "0";
  if (!current.includes(".")) current += ".";
}

function deleteLast() {
  if (justEvaluated) clearAll();
  else if (current !== "") current = current.slice(0, -1) || "0";
}

function calculate(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  return a / b;
}

function evaluate() {
  if (!operator || current === "") return;

  const a = Number(previous);
  const b = Number(current);
  expression = `${previous} ${symbols[operator]} ${current} =`;

  if (operator === "/" && b === 0) {
    current = DIVIDE_ERROR;
  } else {
    // toPrecision removes floating-point noise (0.1 + 0.2)
    current = String(Number(calculate(a, b, operator).toPrecision(12)));
  }

  previous = "";
  operator = null;
  justEvaluated = true;
}

function chooseOperator(nextOperator) {
  if (operator && current !== "") evaluate(); // chaining: 2 + 3 + ...
  if (current === DIVIDE_ERROR) return;

  if (current !== "") {
    previous = current;
    current = "";
  }
  operator = nextOperator;
  expression = `${previous} ${symbols[operator]}`;
  justEvaluated = false;
}

function updateScreen() {
  expressionEl.textContent = expression;
  resultEl.textContent = current || previous;
}

// One listener handles every button
keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (event.detail > 0) button.blur(); // mouse click: drop focus so Enter means "="

  const { number, operator: op, action } = button.dataset;

  if (number) inputNumber(number);
  else if (op) chooseOperator(op);
  else if (action === "decimal") inputDecimal();
  else if (action === "equals") evaluate();
  else if (action === "delete") deleteLast();
  else if (action === "clear") clearAll();

  updateScreen();
});

// Keyboard support
document.addEventListener("keydown", (event) => {
  const { key } = event;
  if (event.ctrlKey || event.metaKey) return;                    // keep browser shortcuts
  if (key === "Enter" && event.target.matches("button")) return; // user tabbed to a button

  if (/^[0-9]$/.test(key)) inputNumber(key);
  else if (["+", "-", "*", "/"].includes(key)) chooseOperator(key);
  else if (key === ".") inputDecimal();
  else if (key === "Enter" || key === "=") evaluate();
  else if (key === "Backspace") deleteLast();
  else if (key === "Escape") clearAll();
  else return;

  event.preventDefault();
  updateScreen();
});