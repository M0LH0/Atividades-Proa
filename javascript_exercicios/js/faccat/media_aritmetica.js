let nota_1
let nota_2
let nota_final

alert("Nota do aluno")

nota_1 = parseInt(prompt("Digite a primeira nota:"))
nota_2 = parseInt(prompt("Digite a segunda nota:"))
nota_final = (nota_1 + nota_2)/2

if (nota_final > 5){
    alert("Aprovado pois a nota final é " + nota_final)
}
else{
    alert("Reprovado pois a nota final é " + nota_final)
}