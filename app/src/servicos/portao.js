// Único arquivo que sabe como falar com a placa.
// Quando a ESP32 for para a nuvem, a mudança fica só aqui.

const TEMPO_LIMITE_MS = 5000

// A versão publicada ainda não alcança a placa, então só simula o toque.
// Quem liga isto é a variável VITE_MODO_DEMONSTRACAO, criada no painel do Render.
export const MODO_DEMONSTRACAO = import.meta.env.VITE_MODO_DEMONSTRACAO === 'true'

const SEM_RESPOSTA = 'A placa não respondeu. Olhe o portão antes de tentar de novo.'
const MUITO_RAPIDO = 'Espere um instante e toque de novo.'

/** Pede um toque no botão do portão. Só termina bem se a placa confirmar. */
export async function acionarPortao() {
  if (MODO_DEMONSTRACAO) {
    await new Promise((resolver) => setTimeout(resolver, 600))
    return
  }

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
