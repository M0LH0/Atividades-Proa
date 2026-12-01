let contador = 0
let numero = 0
let soma = 0
let media = 0

while(true){
    numero = parseInt(prompt("Digite um número, caso queira parar, digite 0"))
    if (numero == 0)
        break;
    soma = soma + numero
    ++contador
}

media = soma / contador

alert("a quantidade de numeros digitados foi: " + contador + " a soma total dos números é: " + soma + " e a média aritmética é: " + media)