let valor1
let valor2

alert("Qual é maior?")

valor1 = parseInt(prompt("Digite um número"))
valor2 = parseInt(prompt("Digite outro número"))

if (valor1 > valor2) {
    alert(valor1 + ", o primeiro valor digitado, é maior")
}
if (valor2 > valor1) {
    alert(valor2 + ", o segundo valor digitado, é maior")
}
else {
    alert("Você digitou o mesmo número duas vezes")
}