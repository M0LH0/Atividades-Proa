let dia
let mes
let estacao
let trimestre

alert("Validados de Trimestre e estação")

dia = parseInt(prompt("Digite o dia do mês"))
mes = parseInt(prompt("Digite o número correspondente ao mês"))

switch(mes){
    case 1: case 2: case 3:
        trimestre = "1ª trimestre"
        break;
    case 4: case 5: case 6:
        trimestre = "2ª trimestre"
        break;
    case 7: case 8: case 9:
        trimestre = "3ª trimestre"
        break;
    case 10: case 11: case 12:
        trimestre= "4ª trimestre"
}

switch(true){
    case (mes == 12 && dia > 20) || mes == 1 || mes == 2 || (mes == 3 && dia < 21):
        estacao = "Verão"
        break;
    case (mes == 3 && dia > 22) || mes == 4 || mes == 5 || (mes == 6 && dia < 21):
        estacao = "Outono"
        break;
    case (mes == 6 && dia > 22) || mes == 7 || mes == 8 || (mes == 9 && dia < 21):
        estacao = "Inverno"
        break;
    case (mes == 9 && dia > 22) || mes == 10 || mes == 11 || (mes == 12 && dia < 21):
        estacao = "Outono"
}

alert("Segundo a data digitada, voce esta no" + trimestre + " na seguinte estação:" + estacao)