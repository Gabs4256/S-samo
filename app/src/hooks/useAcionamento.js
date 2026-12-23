import { useCallback, useRef, useState } from 'react'
import { acionarPortao } from '../servicos/portao.js'

const DURACAO_DA_LUZ_MS = 2000

const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms))

/**
 * Cuida do toque no controle.
 * O estado passa por: parado -> enviando -> acionado (ou erro).
 */
export function useAcionamento() {
  const [estado, setEstado] = useState('parado')
  const [erro, setErro] = useState('')
  const ocupado = useRef(false)

  const acionar = useCallback(async () => {
    // Ignora novos toques até terminar: dois pulsos seguidos fariam o
    // portão abrir e parar.
    if (ocupado.current) return
    ocupado.current = true

    setErro('')
    setEstado('enviando')

    try {
      await acionarPortao()
      setEstado('acionado')
      await esperar(DURACAO_DA_LUZ_MS)
      setEstado('parado')
    } catch (falha) {
      setErro(falha.message)
      setEstado('erro')
    } finally {
      ocupado.current = false
    }
  }, [])

  return { estado, erro, acionar }
}
