export default function Login(){
    function enviarForm(event){
        event.preventDefault()
        console.log("Formulário enviado")
    }
    function ganhouFoco(){
        console.log("Campo selecionado")
    }
    function teclaPressionada(event){
        console.log(event.key)
    }
    return(
        <form onSubmit={enviarForm}>
            <input type="email" placeholder="email" onFocus={ganhouFoco}/>

            <input type="password" placeholder="senha" onFocus={ganhouFoco} onKeyDown={teclaPressionada}/>

            <button type="submit">
                Entrar
            </button>
        </form>
    )
}

// onBlur === sair do campo
// onKeyDown === tecla pressionada
// onFocus === Campo selecionado
