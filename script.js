let current = "0";
let prev = "";
let op = null;

const display = document.getElementById('display');

function update() {
    display.innerText = current;
}

function append(num) {
    if (current === "0") current = num;
    else current += num;
    update();
}

function setOp(symbol) {
    prev = current;
    current = "0";
    op = symbol;
}

function calculate() {
    let a = parseFloat(prev);
    let b = parseFloat(current);
    let res = 0;
    
    if (isNaN(a) || isNaN(b)) return;

    if (op === '+') res = a + b;
    if (op === '-') res = a - b;
    if (op === '*') res = a * b;
    if (op === '/') {
        res = (b === 0) ? "Error" : a / b;
    }
    
    current = res.toString();
    op = null;
    update();
}

function reset() {
    current = "0";
    prev = "";
    op = null;
    update();
}

// Requirement: Button A - Developer Info
function showDev() {
    alert(
        "Developer Information\n" +
        "Name: Anabella Galvez\n" +
        "Email: anabella.galvez@nmsc.edu.ph\n" +
        "Age: 24\n"+
        "Address: Lakewood, Zamboanga del Sur"
    );
}

// Requirement: Button B - Application Info
function showApp() {
    alert(
        "Application Information\n" +
        "App Name: Standard Calculator\n" +
        "Version: 1.0.2.6\n" +
        "Description: A functional calculator that converts letter A into developer's info and B for the application itself's info."
    );
}