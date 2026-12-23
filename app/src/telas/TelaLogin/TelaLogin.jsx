import { useEffect, useState } from 'react'
import { BotaoGoogle } from '../../componentes/BotaoGoogle/BotaoGoogle.jsx'
import { LogoLogin } from '../../componentes/LogoLogin/LogoLogin.jsx'
import { entrarComGoogle, lerErroDaVolta } from '../../servicos/autenticacao.js'
import estilos from './TelaLogin.module.css'

export function TelaLogin({ carregando }) {
  const [erro, setErro] = useState('')

  useEffect(() => {
    lerErroDaVolta().then(setErro)
  }, [])

  async function entrar() {
    setErro('')
    try {
      await entrarComGoogle()
    } catch (falha) {
      setErro(falha.message)
    }
  }

  return (
    <main className={estilos.tela}>
      <div className={estilos.conteudo}>
        <LogoLogin className={estilos.logo} />
        <h1 className={estilos.nome}>SéSamo</h1>

        {/* Enquanto confere a sessão, o botão guarda o lugar sem aparecer. */}
        <div className={estilos.acao} data-carregando={carregando}>
          <BotaoGoogle aoClicar={entrar} />
        </div>

        <p className={estilos.erro} role="alert">
          {erro}
        </p>
      </div>
    </main>
  )
}
