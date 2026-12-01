// Apresentar o total da soma obtida dos cem primeiros números inteiros (1+2+3+4+...+98+99+100).
let contador = 0
let soma = 0

alert("Soma dos primeiros 100 numeros")
alert("Resultado no log")

while(contador < 101){
    soma = soma + contador
    console.log(soma)
    ++contador
}
