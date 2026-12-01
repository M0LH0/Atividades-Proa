// Apresentar os resultados de uma tabuada de multiplicar (de 1 até 10) de um número qualquer
let contador = 1
let resultado = 0

alert("Tabuada")

let numero = parseInt(prompt("Digite um número:"))
while (contador < 11){
    resultado = contador * numero
    console.log(numero + contador + "=" + resultado)
    contador = contador + 1
}