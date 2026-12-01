function Button() {
    function mensagem() {
        console.log("Pressionado")
    }
    return (
        <button onClick={mensagem}>Clique Aqui</button>
    )
}

export default Button