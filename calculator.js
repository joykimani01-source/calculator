const display = document.getElementById("display");
const calculateButton = document.getElementById("calculateButton");
let num1 = "";
let num2 = "";
let operator = "";
//click on the number buttons to add the number to the display
function addNumber(number) {
    display.value += number;
}
function calculate (op) {
    if (op === "add") {
        operator = "+";
    }
}
//Display result when the equal button is clicked
function calculateResult() {
    if (operator === "+") {
        num1 = display.value.split("+")[0];
        num2 = display.value.split("+")[1];
    }
    else if (operator === "-") {
        num1 = display.value.split("-")[0];
        num2 = display.value.split("-")[1];
    }
    else if (operator === "*") {
        num1 = display.value.split("*")[0];
        num2 = display.value.split("*")[1];
    }
    else if (operator === "/") {
        num1 = display.value.split("/")[0];
        num2 = display.value.split("/")[1];
    }
}
//Calculate the result when the calculate button is clicked
calculateButton.addEventListener("click", function () {
    if (num1 && operator && num2) {
        let result;
        switch (operator) {
            case "+":
                result = parseFloat(num1) + parseFloat(num2);
                break;
            case "-":
                result = parseFloat(num1) - parseFloat(num2);
                break;
            case "*":
                result = parseFloat(num1) * parseFloat(num2);
                break;
            case "/":
                result = parseFloat(num1) / parseFloat(num2);
                break;
        }
        display.value = result;
    }
});
//Clear the display when the clear button is clicked
const clearButton = document.getElementById("clearButton");
clearButton.addEventListener("click", function () {
    display.value = "";
    num1 = "";
    num2 = "";
    operator = "";
});
//calculate and displey the result when the equal button is clicked
const equalButton = document.getElementById("calculateButton");