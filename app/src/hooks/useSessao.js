import { useEffect, useState } from 'react'
import { observarSessao } from '../servicos/autenticacao.js'

/** Sessão de quem entrou. Enquanto carrega é undefined; sem login é null. */
export function useSessao() {
  const [sessao, setSessao] = useState(undefined)

  useEffect(() => observarSessao(setSessao), [])

  return sessao
}
