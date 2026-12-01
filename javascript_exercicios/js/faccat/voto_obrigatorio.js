let ano_atual
let ano_nascimento
let idade

alert("Voto Obrigatório")
ano_atual = parseInt(prompt("Digite o ano atual:"))
ano_nascimento = parseInt(prompt("Digite o ano de seu nascimento:"))

idade = ano_atual - ano_nascimento

if (idade < 16) {
    alert("Você não pode votar, pois sua idade é " + idade)
}
else if (idade > 17) {
    alert("Seu voto é obrigatório, pois sua idade é " + idade)
}
else {
    alert("Seu voto é opcional, pois sua idade é " + idade)
}