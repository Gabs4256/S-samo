// Único arquivo que sabe como falar com a placa.
// Quando a ESP32 for para a nuvem, a mudança fica só aqui.

const TEMPO_LIMITE_MS = 5000

const SEM_RESPOSTA = 'A placa não respondeu. Olhe o portão antes de tentar de novo.'
const MUITO_RAPIDO = 'Espere um instante e toque de novo.'

/** Pede um toque no botão do portão. Só termina bem se a placa confirmar. */
export async function acionarPortao() {
  let resposta
  let dados

  try {
    resposta = await fetch('/api/acionar', {
      method: 'POST',
      headers: { 'X-SeSamo': '1' },
      signal: AbortSignal.timeout(TEMPO_LIMITE_MS),
    })
    dados = await resposta.json()
  } catch {
    // Sem rede, tempo esgotado ou resposta que não veio da placa.
    throw new Error(SEM_RESPOSTA)
  }

  if (resposta.status === 429) throw new Error(MUITO_RAPIDO)
  if (!resposta.ok || dados?.acionado !== true) throw new Error(SEM_RESPOSTA)
}
