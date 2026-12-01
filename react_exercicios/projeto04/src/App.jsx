import './App.css'
import Saudacao from './components/Saudacao'
import Titulo from './components/Titulo'
import Aluno from './components/Aluno'
import Botao from './components/Botao'
import Produto from './components/Produto'

function App() {

  return (
    <>
      <Saudacao nome="Jailson"/>
      <Saudacao nome="Aurora"/>
      <Titulo texto="Não guita"/>
      <Titulo texto="Curso de ReactJS"/>
      <Aluno nome="Carlos"/>
      <Aluno nome="Ana"/>
      <Aluno nome="Marcos"/>
      <Botao texto="Cadastrar"/>
      <Botao texto="Entrar"/>
      <Botao texto="Cancelar"/>
      <Produto nome="Placa de video" preco="2.500"/>
    </>
  )
}

export default App
