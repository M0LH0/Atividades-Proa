let valor1
let valor2

alert("Ordem Crescente")

valor1 = parseInt(prompt("Digite um número"))
valor2 = parseInt(prompt("Digite outro número"))

if (valor1 > valor2){
    alert(valor1 + " " + valor2)
}
if (valor2 > valor1){
    alert(valor2 + " " + valor1)
}
else{
    alert("os valores são idênticos")
}