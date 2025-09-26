// Variables globales para la calculadora funcional
let expression = "";
let result = "0";
// Función para mostrar calculadoras
function showCalculator(type) {
    document.getElementById('portal-main').style.display = 'none';
    document.getElementById('calc-' + type).style.display = 'block';
    // Inicializar calculadora funcional si es necesaria
    if (type === 'funcional') {
        initFunctionalCalculator();
    }
}
// Función para regresar al portal
function showPortal() {
    document.getElementById('portal-main').style.display = 'block';
    document.querySelectorAll('.calculator-app').forEach(app => {
        app.style.display = 'none';
    });
    // Limpiar formularios
    clearAllForms();
}
// Función para limpiar todos los formularios
function clearAllForms() {
    // Limpiar nómina
    document.getElementById('nominaForm').reset();
    // Limpiar calculadora funcional
    expression = "";
    result = "0";
    updateScreen();
    // Limpiar calculadora de cuadrado
    document.getElementById('num1').value = '';
    document.getElementById('resultado').value = '';
    document.getElementById('lista').innerHTML = '';
}
// Funciones de la calculadora de nómina
function calcularNomina() {
    let horas = parseFloat(document.getElementById("horas").value);
    let costo = parseFloat(document.getElementById("costo").value);
    if (isNaN(horas) || isNaN(costo)) {
        alert("Por favor ingresa horas y costo válidos.");
        return;
    }
    let horasNormales = Math.min(horas, 40);
    let horasExtras = Math.max(horas - 40, 0);
    let subtotal = (horasNormales * costo) + (horasExtras * costo * 1.5);
    let ispt = subtotal * 0.10;
    let pago = subtotal - ispt;
    document.getElementById("horasNormales").value = horasNormales.toFixed(2);
    document.getElementById("horasExtras").value = horasExtras.toFixed(2);
    document.getElementById("subtotal").value = subtotal.toFixed(2);
    document.getElementById("ispt").value = ispt.toFixed(2);
    document.getElementById("pago").value = pago.toFixed(2);
}
// Funciones de la calculadora funcional
function updateScreen() {
    const expressionEl = document.getElementById("expression");
    const resultEl = document.getElementById("result");
    if (expressionEl) expressionEl.textContent = expression;
    if (resultEl) resultEl.textContent = result;
}
function calculate() {
    try {
        let calc = expression.replace(/÷/g, "/").replace(/×/g, "*");
        let evalResult = Function('"use strict";return (' + calc + ')')();
        if (isNaN(evalResult) || !isFinite(evalResult)) {
            result = "Error";
            expression = "";
        } else {
            result = evalResult.toString();
            expression = result;
        }
    } catch {
        result = "Error";
        expression = "";
    }
    updateScreen();
}
function initFunctionalCalculator() {
    const keys = document.getElementById("keys");
    if (!keys) return;
    keys.addEventListener("click", e => {
        const btn = e.target;
        const value = btn.dataset.value;
        const action = btn.dataset.action;
        if (value) {
            expression += value;
        } else if (action) {
            if (action === "clear") {
                expression = "";
                result = "0";
            } else if (action === "back") {
                expression = expression.slice(0, -1);
            } else if (action === "percent") {
                expression += "/100";
            } else if (action === "neg") {
                if (expression) expression = `(-1*(${expression}))`;
            } else if (action === "calculate") {
                calculate();
                return;
            }
        }
        updateScreen();
    });
    document.addEventListener("keydown", e => {
        if (document.getElementById('calc-funcional').style.display === 'block') {
            if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
                expression += e.key;
            } else if (e.key === "Enter") {
                calculate();
                return;
            } else if (e.key === "Backspace") {
                expression = expression.slice(0, -1);
            }
            updateScreen();
        }
    });
    updateScreen();
}
// Función de la calculadora de cuadrado
function cuadrado() {
    let num1 = document.getElementById("num1").value.trim();
    if (num1 === "" || isNaN(num1)) {
        alert("⚠️ Ingrese un número válido");
        return;
    }
    let n = parseInt(num1);
    let resultado = Math.pow(n, 2);
    document.getElementById("resultado").value = resultado;
    let listaDiv = document.getElementById("lista");
    listaDiv.innerHTML = "<b>Cuadrados del 1 al " + n + ":</b><br>";
    for (let i = 1; i <= n; i++) {
        listaDiv.innerHTML += `${i}² = ${i * i}<br>`;
    }
}
// Inicialización
document.addEventListener('DOMContentLoaded', function () {
    updateScreen();
});