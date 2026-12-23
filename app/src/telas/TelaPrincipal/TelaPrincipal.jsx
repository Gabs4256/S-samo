import { Casa } from '../../componentes/Casa/Casa.jsx'
import { ControleRemoto } from '../../componentes/ControleRemoto/ControleRemoto.jsx'
import { useAcionamento } from '../../hooks/useAcionamento.js'
import { MODO_DEMONSTRACAO } from '../../servicos/portao.js'
import estilos from './TelaPrincipal.module.css'

const mensagemDeSucesso = MODO_DEMONSTRACAO ? 'Toque simulado' : 'Portão acionado'

export function TelaPrincipal() {
  const { estado, erro, acionar } = useAcionamento()

  return (
    <main className={estilos.tela}>
      <h1 className="apenas-leitor">Portão de casa</h1>

      <div className={estilos.cena}>
        <Casa className={estilos.casa} />
        <div className={estilos.controle}>
          <ControleRemoto estado={estado} aoClicar={acionar} />
        </div>
      </div>

      <p className="apenas-leitor" role="status">
        {estado === 'acionado' ? mensagemDeSucesso : ''}
      </p>

      <p className={`${estilos.aviso} ${estilos.erro}`} role="alert">
        {erro}
      </p>

      {MODO_DEMONSTRACAO && (
        <p className={estilos.aviso}>Demonstração: o portão de verdade não é acionado.</p>
      )}
    </main>
  )
}
