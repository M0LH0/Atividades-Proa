function ComprarProduto(nome) {
    console.log(`Comprando ${nome}`)
    return (
        <button onClick={() => ComprarProduto("Notebook")}>Comprar</button>
    )
}

export default ComprarProduto