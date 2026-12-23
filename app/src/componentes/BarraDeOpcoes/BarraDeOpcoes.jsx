import { IconeCasa, IconeMais, IconePessoa } from '../icones/Icones.jsx'
import estilos from './BarraDeOpcoes.module.css'

/** Barra de baixo. Só a casinha tem tela; as laterais ficam para depois. */
export function BarraDeOpcoes() {
  return (
    <nav className={estilos.barra} aria-label="Opções">
      <div className={`${estilos.lado} ${estilos.esquerdo}`}>
        <button type="button" className={estilos.opcao} aria-label="Adicionar (em breve)" disabled>
          <IconeMais />
        </button>
      </div>

      <div className={estilos.centro}>
        {/* Fundo da barra com o recorte curvo em volta da casinha */}
        <svg className={estilos.recorte} viewBox="0 0 128 72" aria-hidden="true">
          <path d="M0 0C12 0 16 5 17 13A47 47 0 0 0 111 13C112 5 116 0 128 0V72H0Z" />
        </svg>
        <button type="button" className={estilos.principal} aria-label="Início" aria-current="page">
          <IconeCasa />
        </button>
      </div>

      <div className={`${estilos.lado} ${estilos.direito}`}>
        <button type="button" className={estilos.opcao} aria-label="Perfil (em breve)" disabled>
          <IconePessoa />
        </button>
      </div>
    </nav>
  )
}
