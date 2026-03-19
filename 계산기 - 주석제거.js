let history = []; // 계산 기록을 저장하는 배열
let currentInput = ""; // 현재 입력값
let firstNumber = null; // 첫 번째 숫자
let operator = null; // 선택된 연산자

const appendNumber = (number) => {
  try {
    if (!/^[0-9]$/.test(number)) throw new Error("유효한 숫자를 입력하세요.");

    currentInput += number;

    const display = document.getElementById("display");
    if (!display) throw new Error("디스플레이 요소를 찾을 수 없습니다.");
    display.textContent = currentInput;
  } catch (error) {
    showError(error.message);
  }
};

const setOperator = (op) => {
  try {
    if (!["+", "-", "*", "/"].includes(op)) throw new Error("유효한 연산자를 선택하세요.");

    if (!currentInput) throw new Error("숫자를 먼저 입력하세요.");

    firstNumber = Number(currentInput);

    if (isNaN(firstNumber)) throw new Error("유효한 숫자를 입력하세요.");

    operator = op;
    currentInput = ""; 
    document.getElementById("display").textContent = "0";
  } catch (error) {
    showError(error.message);
  }
};

const clearDisplay = () => {
  currentInput = "";
  firstNumber = null;
  operator = null;
  document.getElementById("display").textContent = "0";
  document.getElementById("result").classList.add("d-none");
};

const calculate = () => {
  const resultElement = document.getElementById("result");
  try {
    if (firstNumber === null || operator === null || !currentInput) throw new Error("계산에 필요한 값이 부족합니다.");

    const secondNumber = Number(currentInput);

    if (isNaN(secondNumber)) throw new Error("유효한 숫자를 입력하세요.");

    if (operator === "/" && secondNumber === 0) throw new Error("0으로 나눌 수 없습니다.");

    let result;
    switch (operator) {
      case "+":
        result = firstNumber + secondNumber;
        break;
      case "-":
        result = firstNumber - secondNumber;
        break;
      case "*":
        result = firstNumber * secondNumber;
        break;
      case "/":
        result = firstNumber / secondNumber;
        break;
      default:
        throw new Error("알 수 없는 연산자입니다.");
    }

    resultElement.classList.remove("d-none", "alert-danger");
    resultElement.classList.add("alert-info");
    resultElement.textContent = `결과: ${result}`;

    const record = { firstNumber, operator, secondNumber, result };
    history.push(record);
    console.log("계산 기록:", JSON.stringify(history, null, 2));

    currentInput = result.toString();
    firstNumber = null;
    operator = null;
    document.getElementById("display").textContent = currentInput;
  } catch (error) {
    showError(error.message);
  }
};

const showError = (message) => {
  const resultElement = document.getElementById("result");
  resultElement.classList.remove("d-none", "alert-info");
  resultElement.classList.add("alert-danger");
  resultElement.textContent = `에러: ${message}`;
};