export default function Campo(){
    function digitando(event){
        console.log(event.target.value)
    }
    return(
        <input type="text" onChange={digitando} placeholder="Digite seu e-mail" />
    )
}