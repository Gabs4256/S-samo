# Tarefa: criar a tela principal do app SéSamo

Você está no meu projeto React + Vite (JavaScript). O app é um PWA que vai abrir o portão da minha casa pelo celular. Crie **somente a tela principal**, exatamente como descrita aqui. Responda em português e explique o que fez passo a passo, pois estou aprendendo.

## Regras

- **Não faça commit, push nem pull request.** Os commits são meus.
- Copie os arquivos da seção "Código" **exatamente como estão**, sem mudar medidas, cores, nomes ou textos. Não use outra biblioteca de interface.
- Trabalhe na pasta do app, que é a que tem o `package.json` com o Vite. Os caminhos abaixo partem dela. Se a pasta aberta for a do `main.py`, o app deve estar em uma subpasta, como `app/`. Não mexa no `main.py`.
- Se o projeto usar TypeScript (`src/main.tsx`), ou se os arquivos do modelo do Vite já tiverem mudanças minhas, pare e me avise antes de alterar.
- Nunca coloque senhas ou chaves no código.

## Como a tela deve ser

- Fundo cinza claro. No centro, a silhueta preta de uma casa com portão de enrolar.
- Embaixo do portão, um controle remoto com três ondas de sinal. O controle é o botão clicável.
- Ao clicar, a luz do controle e as ondas ficam verdes por 1,5 segundo e depois apagam. Cliques com a luz acesa não fazem nada. O portão desenhado não se mexe.
- O clique é só visual. Não envie nada para a placa nem crie chamadas de rede.
- Embaixo, uma barra branca de cantos arredondados com três ícones. A casinha fica no meio, verde, em um círculo elevado com recorte curvo em volta. O "+" e a pessoa ficam nos lados, em cinza e desativados.
- O desenho mantém a mesma proporção em qualquer celular, em pé ou deitado, sem rolagem.
- O app é instalável como PWA e abre sem internet.

