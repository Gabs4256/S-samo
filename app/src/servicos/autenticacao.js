// Único arquivo que sabe como falar com o Supabase.
import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const chave = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Sem as duas variáveis o app abre na tela de login e avisa, em vez de quebrar.
const supabase =
  url && chave
    ? // No fluxo PKCE a sessão não passa pelo endereço da página: volta só um
      // código de uso único, que não serve em outro navegador.
      createClient(url, chave, { auth: { flowType: 'pkce' } })
    : null

const NAO_CONFIGURADO = 'O login ainda não foi configurado.'
const NAO_ENTROU = 'Não foi possível entrar com o Google. Tente de novo.'

/** Leva para a página do Google. Na volta, o app abre já com a sessão. */
export async function entrarComGoogle() {
  if (!supabase) throw new Error(NAO_CONFIGURADO)

  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/`,
      // Sempre deixa escolher a conta, mesmo se já houver uma aberta.
      queryParams: { prompt: 'select_account' },
    },
  })
  if (error) throw new Error(NAO_ENTROU)
}

/**
 * Avisa a sessão atual (ou null) agora e a cada mudança.
 * Devolve a função que para de avisar.
 */
export function observarSessao(aoMudar) {
  if (!supabase) {
    aoMudar(null)
    return () => {}
  }

  const { data } = supabase.auth.onAuthStateChange((_evento, sessao) => aoMudar(sessao))
  return () => data.subscription.unsubscribe()
}

/** Diz se a volta do Google falhou, por exemplo quando a pessoa cancela. */
export async function lerErroDaVolta() {
  // Lido antes de esperar, porque o Supabase limpa o endereço quando dá certo.
  const voltouDoGoogle = /[?&#](code|error)=/.test(window.location.href)
  if (!supabase || !voltouDoGoogle) return ''

  await supabase.auth.initialize()
  const { data } = await supabase.auth.getSession()

  // Tira o código ou o erro do endereço, para não repetir ao recarregar.
  window.history.replaceState(null, '', window.location.pathname)
  return data.session ? '' : NAO_ENTROU
}
