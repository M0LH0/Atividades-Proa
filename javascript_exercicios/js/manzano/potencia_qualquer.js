let base
let expoente
let resultado = 0

alert("Potencia")

base = parseInt(prompt("Digite o valor da base:"))
expoente = parseInt(prompt("Digite o valor do expoente"))
resultado = base

if (expoente == 0) {
    resultado = 1
}

while (expoente != 1) {
    resultado = resultado * base
    --expoente
}

alert("O resultado da potencia é: " + resultado)