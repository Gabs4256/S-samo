const LARGURA_DA_FOLHA = 276
const ALTURA_DA_FOLHA = 19
const ESPACO_ENTRE_FOLHAS = 4
const TOPO_DAS_FOLHAS = 146
const QUANTIDADE_DE_FOLHAS = 5

const folhas = Array.from({ length: QUANTIDADE_DE_FOLHAS }, (_, indice) => (
  <rect
    key={indice}
    x={(400 - LARGURA_DA_FOLHA) / 2}
    y={TOPO_DAS_FOLHAS + indice * (ALTURA_DA_FOLHA + ESPACO_ENTRE_FOLHAS)}
    width={LARGURA_DA_FOLHA}
    height={ALTURA_DA_FOLHA}
    rx="2"
  />
))

/** Desenho da casa com o portão de enrolar. É só ilustração. */
export function Casa({ className }) {
  return (
    <svg className={className} viewBox="0 0 400 320" fill="currentColor" aria-hidden="true">
      {/* Telhado e paredes */}
      <path d="M200 4 398 50a2 2 0 0 1 2 2V316a4 4 0 0 1-4 4H374a4 4 0 0 1-4-4V88H30V316a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V52a2 2 0 0 1 2-2Z" />
      {/* Caixa e trilhos do portão */}
      <rect x="42" y="102" width="316" height="38" rx="3" />
      <rect x="44" y="146" width="10" height="32" rx="2" />
      <rect x="346" y="146" width="10" height="32" rx="2" />
      {folhas}
    </svg>
  )
}
