alert("Reajuste de Salário")
let salario_atual = parseFloat(prompt("Digite seu salário atual:"))
let reajuste = parseFloat(prompt("Digite a porcentagem do reajuste:"))
reajuste = salario_atual * reajuste / 100
let salario_atualizado = salario_atual + reajuste
alert("O salário com aumento é: " + salario_atualizado)