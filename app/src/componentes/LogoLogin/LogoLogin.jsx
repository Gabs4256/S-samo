const TOPO_DAS_FOLHAS = 146
const DISTANCIA_ENTRE_FOLHAS = 24.86
const QUANTIDADE_DE_FOLHAS = 7

const folhas = Array.from({ length: QUANTIDADE_DE_FOLHAS }, (_, indice) => (
  <rect
    key={indice}
    x="62"
    y={TOPO_DAS_FOLHAS + indice * DISTANCIA_ENTRE_FOLHAS}
    width="276"
    height="20.86"
    rx="2"
  />
))

const CONTORNO_DA_CHAVE =
  'M0-62a62 62 0 0 1 58.5 41.5H214a10 10 0 0 1 10 10V50a8 8 0 0 1-8 8H196a8 8 0 0 1-8-8V20.5H166V40a8 8 0 0 1-8 8H140a8 8 0 0 1-8-8V20.5H58.5A62 62 0 1 1 0-62Z'
const FURO_DA_CHAVE = 'M0-26a26 26 0 1 0 0 52a26 26 0 1 0 0-52Z'

/**
 * Casinha com o portão fechado e a chave na diagonal. É só ilustração.
 * O viewBox sobra 50 de cada lado: assim a casinha fica no centro exato,
 * mesmo com a chave passando da parede direita.
 */
export function LogoLogin({ className }) {
  return (
    <svg className={className} viewBox="-50 0 500 372" fill="var(--cor-tinta)" aria-hidden="true">
      {/* Telhado e paredes */}
      <path d="M200 4 398 50a2 2 0 0 1 2 2V316a4 4 0 0 1-4 4H374a4 4 0 0 1-4-4V88H30V316a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V52a2 2 0 0 1 2-2Z" />
      {/* Caixa e trilhos do portão */}
      <rect x="42" y="102" width="316" height="38" rx="3" />
      <rect x="44" y="146" width="10" height="170" rx="2" />
      <rect x="346" y="146" width="10" height="170" rx="2" />
      {folhas}

      <g transform="translate(372 178) rotate(125) scale(0.92)">
        {/* Contorno branco que separa a chave da casinha */}
        <path d={CONTORNO_DA_CHAVE} fill="#ffffff" stroke="#ffffff" strokeWidth="28" strokeLinejoin="round" />
        <path d={`${CONTORNO_DA_CHAVE}${FURO_DA_CHAVE}`} fillRule="evenodd" />
      </g>
    </svg>
  )
}
