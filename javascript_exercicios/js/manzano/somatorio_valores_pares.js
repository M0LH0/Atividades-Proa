// Elaborar um programa que apresente no final o somatório dos valores pares existentes na faixa de 1 até 500

let contador = 1
let somatorio = 0

while (contador < 501) {
    if (contador % 2 == 0) {
        somatorio = somatorio + contador
        console.log(somatorio)
    }
    // contador = contador + 1
    ++contador
}