# Tarefa: criar a tela de login com Google do SéSamo

Você está no meu projeto. Em `app/` fica o app em React + Vite (JavaScript, PWA). Crie a tela de login: a pessoa entra com a conta Google, pelo Supabase, e o app abre a tela principal que já existe. **Faça apenas isso.** Responda em português e explique o que fez passo a passo, pois estou aprendendo.

## Antes de começar

Rode `git status` e `git log -1`. Este prompt parte do commit f2cb71f. Se houver mudanças sem commit em `app/`, ou se `app/src/App.jsx` ou `app/.env.example` tiverem mudado depois dele, pare e me avise.

## Regras

- **Não faça commit, push nem pull request.** Os commits são meus.
- **Não acione a placa.** Não mande nenhum pedido para o IP dela nem para `/api/acionar`: isso mexe em um portão de verdade.
- Não abra nem mostre o `app/.env` ou o `secrets.py`. Quem preenche o `.env` sou eu.
- Nunca use nem peça a chave secreta do Supabase (`sb_secret_...` ou `service_role`) ou o Client Secret do Google. Nada disso entra no app.
- Instale só `@supabase/supabase-js`. Não rode `npm audit fix --force`.
- Fora do escopo: verificação em duas etapas, botão de sair, lista de quem pode entrar, tabelas no banco e conexão da placa com a nuvem.
- Os arquivos da seção "Código" estão completos. Copie cada um **exatamente como está**, sem mudar medidas, cores ou textos. Não mexa em outros arquivos.

## Como deve funcionar

1. Sem login, aparece só a tela de login: fundo branco, logo preta, o nome SéSamo e o botão "Continuar com o Google", tudo no mesmo eixo central.
2. O botão leva para a página do Google. Na volta, o app abre a tela principal.
3. Ao abrir de novo, quem já entrou vai direto para a tela principal.
4. Se a pessoa cancelar ou algo falhar, a tela de login mostra um aviso.
5. Sem as variáveis do Supabase, o app abre no login e o botão avisa que falta configurar.
6. A tela principal não muda. O site publicado continua em modo demonstração, e no meu computador `npm run dev` continua acionando a placa, agora depois do login.

## Passos

1. Na pasta `app`, rode `npm install @supabase/supabase-js@^2.121.0`.
2. Crie ou substitua os arquivos da seção "Código".
3. Rode `npm run lint` e `npm run build`. Se algo falhar, me mostre o erro antes de mudar o código.
4. Liste os arquivos criados e alterados, incluindo `package.json` e `package-lock.json`, e explique em poucas linhas o caminho do login.

