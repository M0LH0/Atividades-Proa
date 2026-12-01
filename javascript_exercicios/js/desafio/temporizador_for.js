alert("Temporizador")

let diasDIgitados = parseInt(prompt("Digite os dias"))
let horasDigitadas = parseInt(prompt("Digite as horas"))
let minutosDigitados = parseInt(prompt("Digite os minutos"))
let segundosDigitados = parseInt(prompt("Digite os segundos"))

for (let dias = diasDigitados; dias > -1; dias--) {
    for (let horas = horasDigitadas; horas > -1; horas--) {
        for (let minutos = minutosDigitados; minutos > -1; minutos--) {
            for (let segundos = segundosDigitados; minutos > -1; minutos--) {
                console.log(minutos + ":" + segundos)
            }
            segundosDigitados = 59
        }
        minutosDigitados = 59
    }
    horasDigitadas = 23
}