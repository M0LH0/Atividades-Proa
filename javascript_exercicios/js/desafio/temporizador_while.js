let minutos = 0
let segundos = 0

alert("temporizador")

minutos = parseInt(prompt("Digite os minutos"))
segundos = parseInt(prompt("Digite os segundos"))

while (minutos >-1){
    while(segundos >-1){
        console.log(minutos + ":" + segundos)
        segundos--
    }
    segundos = 59
    minutos--
}