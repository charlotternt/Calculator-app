let resultField = document.getElementById("result");
let currentInput = "";

function appendNumber(number) {
  currentInput += number;
  resultField.value = currentInput;
}

function appendOperator(operator) {
  currentInput += " " + operator + " ";
  resultField.value = currentInput;
}

function appendDecimal() {
  if (!currentInput.endsWith(".")) {
    currentInput += ".";
    resultField.value = currentInput;
  }
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  resultField.value = currentInput;
}

function clearResult() {
  currentInput = "";
  resultField.value = currentInput;
}

function calculateResult() {
  try {
    currentInput = eval(currentInput).toString();
    resultField.value = currentInput;
  } catch (error) {
    resultField.value = "Erreur";
    currentInput = "";
  }
}
