// Apresentar os resultados das potências de 3, variando do expoente 0 até o expoente 15. Deve ser considerado que qualquer número elevado a zero é 1, e elevado a 1 é ele próprio. Observe que neste exercício não pode ser utilizado o operador de exponenciação do portuguol (^).

let contador = 0
let resultado = 3

alert("Potencia Sem Operador")
alert("o resultado será mostrado no log")

while (contador < 16){
    if(contador == 0){
        console.log("3⁰ = 1")
    }
    if(contador == 1){
        console.log("3¹ = 3")
    }
    else if (contador > 1){
        resultado = resultado * 3
        console.log("3^" + contador + " = " +resultado)
    }
    console.log("-------")
    ++contador
}