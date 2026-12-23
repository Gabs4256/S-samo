import { useCallback, useEffect, useState } from 'react'

const DURACAO_DA_LUZ_MS = 1500

/**
 * Guarda se o controle acabou de ser clicado.
 *
 * Por enquanto o clique é só visual: nada é enviado para a placa.
 * Quando a ESP32 estiver na nuvem, o envio do comando entra em `acionar`.
 */
export function useAcionamento() {
  const [acionado, setAcionado] = useState(false)

  useEffect(() => {
    if (!acionado) return

    const temporizador = setTimeout(() => setAcionado(false), DURACAO_DA_LUZ_MS)
    return () => clearTimeout(temporizador)
  }, [acionado])

  // Com a luz ainda acesa, um novo toque não muda nada. Isso evita o
  // clique duplo, que no portão de verdade mandaria abrir e parar.
  const acionar = useCallback(() => setAcionado(true), [])

  return { acionado, acionar }
}
