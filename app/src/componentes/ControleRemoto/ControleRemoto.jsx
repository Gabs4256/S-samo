import estilos from './ControleRemoto.module.css'

/** Controle do portão. O controle inteiro é o botão clicável. */
export function ControleRemoto({ acionado, aoClicar }) {
  return (
    <button
      type="button"
      className={estilos.controle}
      data-acionado={acionado}
      aria-label="Acionar o portão"
      onClick={aoClicar}
    >
      <svg className={estilos.desenho} viewBox="0 0 136 200" aria-hidden="true">
        {/* Ondas do sinal, da mais próxima para a mais distante */}
        <g className={estilos.ondas}>
          <path d="M45 58Q68 38 91 58" />
          <path d="M30 41Q68 8 106 41" />
          <path d="M15 24Q68 -22 121 24" />
        </g>

        <g className={estilos.corpo}>
          <rect className={estilos.carcaca} x="36" y="70" width="64" height="126" rx="32" />
          <circle className={estilos.aro} cx="68" cy="104" r="19" />
          <circle className={estilos.luz} cx="68" cy="104" r="12" />
          <path className={estilos.detalhe} d="M58 160H78" />
        </g>
      </svg>
    </button>
  )
}
