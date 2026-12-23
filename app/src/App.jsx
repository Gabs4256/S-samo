import { BarraDeOpcoes } from './componentes/BarraDeOpcoes/BarraDeOpcoes.jsx'
import { TelaPrincipal } from './telas/TelaPrincipal/TelaPrincipal.jsx'
import estilos from './App.module.css'

export default function App() {
  return (
    <div className={estilos.app}>
      <TelaPrincipal />
      <BarraDeOpcoes />
    </div>
  )
}
