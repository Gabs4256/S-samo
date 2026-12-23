import { Casa } from '../../componentes/Casa/Casa.jsx'
import { ControleRemoto } from '../../componentes/ControleRemoto/ControleRemoto.jsx'
import { useAcionamento } from '../../hooks/useAcionamento.js'
import estilos from './TelaPrincipal.module.css'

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
        {estado === 'acionado' ? 'Portão acionado' : ''}
      </p>

      <p className={estilos.erro} role="alert">
        {erro}
      </p>
    </main>
  )
}
