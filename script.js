const currDisplay = document.getElementById('current-display');
const prevDisplay = document.getElementById('previous-display');
const numbers = document.querySelectorAll('[number]');
const operations = document.querySelectorAll('[operation]');
const equalBtn = document.getElementById('equals');
const clearBtn = document.getElementById('clear');
const deleteBtn = document.getElementById('delete');

let operation = undefined;
let currentValue = '';
let previousValue = '';

function updateDisplay() {
    currDisplay.innerText = currentValue;
    prevDisplay.innerText = previousValue;
}

function compute() {
    const a = parseFloat(previousValue);
    const b = parseFloat(currentValue);
    if (isNaN(a) || isNaN(b)) return;

    let result;
    switch (operation) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            if (b === 0) {
                currentValue = 'Error';
                previousValue = '';
                operation = undefined;
                updateDisplay();
                return;
            }
            result = a / b;
            break;
        default:
            return;
    }

    currentValue = String(parseFloat(result.toFixed(10)));
    previousValue = '';
    operation = undefined;
    updateDisplay();
}

function clearAll() {
    currentValue = '';
    previousValue = '';
    operation = undefined;
    updateDisplay();
}

function deleteLast() {
    currentValue = currentValue.toString().slice(0, -1);
    updateDisplay();
}

function appendNumber(number) {
    if (number === '.' && currentValue.includes('.')) return;
    currentValue += number;
    updateDisplay();
}

function chooseOperation(op) {
    if (currentValue === '' && previousValue === '') return;
    if (currentValue === '') {
        operation = op;
        return;
    }
    if (previousValue !== '') compute();
    operation = op;
    previousValue = currentValue;
    currentValue = '';
    updateDisplay();
}

numbers.forEach(btn => {
    btn.addEventListener('click', () => appendNumber(btn.innerText));
});

operations.forEach(btn => {
    btn.addEventListener('click', () => chooseOperation(btn.innerText));
});

equalBtn.addEventListener('click', () => compute());
clearBtn.addEventListener('click', () => clearAll());
deleteBtn.addEventListener('click', () => deleteLast());
