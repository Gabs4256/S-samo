import { BarraDeOpcoes } from './componentes/BarraDeOpcoes/BarraDeOpcoes.jsx'
import { useSessao } from './hooks/useSessao.js'
import { TelaLogin } from './telas/TelaLogin/TelaLogin.jsx'
import { TelaPrincipal } from './telas/TelaPrincipal/TelaPrincipal.jsx'
import estilos from './App.module.css'

export default function App() {
  const sessao = useSessao()

  if (!sessao) return <TelaLogin carregando={sessao === undefined} />

  return (
    <div className={estilos.app}>
      <TelaPrincipal />
      <BarraDeOpcoes />
    </div>
  )
}
