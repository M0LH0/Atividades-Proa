let produto_nome
let valor_unidade
let total = 0
let resposta = "SIM"

alert("Caixa de mercado")

while (true) {
    produto_nome = prompt("Digite o nome do produto")
    valor_unidade = parseFloat(prompt("Digite o valor do produto"))
    total = total + valor_unidade
    resposta = prompt("Deseja adicionar outro produto? (SIM/NAO)")
    if (resposta == "NAO")
        break;
}
if (total > 200) {
    total = total - (total % 10)
}

alert("O total da compra ficou " + total + "R$")