let horas_trabalhadas
let horas_semana
let salario_hora
let salario_total

alert("Calculo de Hora Extra")

horas_trabalhadas = parseInt(prompt("Digite as horas trabalhadas neste mês"))
salario_hora = parseFloat(prompt("Qual seu salário por hora?"))

horas_semana = horas_trabalhadas / 4

if (horas_semana > 40)