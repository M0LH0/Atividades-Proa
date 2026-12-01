alert("Total da compra de maçãs")
let valor_maca = 1.30
let total_macas

total_macas = parseInt(prompt("Quantas maças voce gostaria de comprar?"))

if (total_macas > 11){
    valor_maca = 1.00
}
let preco = total_macas * valor_maca

alert("O valor fica: $" + preco)