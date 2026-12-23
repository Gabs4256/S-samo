# Tarefa: fechar a etapa 1 do SéSamo (correções de segurança e modo demonstração)

Você está no meu projeto. Na raiz fica o `main.py` (ESP32, MicroPython v1.29.0) e em `app/` fica o app em React + Vite. Uma revisão de segurança do commit c404c64 encontrou três falhas no `main.py`, e falta o modo demonstração do site publicado. Responda em português e explique o que fez passo a passo, pois estou aprendendo.

## Antes de começar

Rode `git status` e `git log -1`. Se houver mudanças sem commit nos arquivos da seção "Código", ou se algum deles tiver mudanças feitas depois do commit c404c64, pare e me avise.

## Regras

- **Não faça commit, push nem pull request.** Os commits são meus.
- **Não acione a placa.** Não mande nenhum pedido para o IP dela nem para `/api/acionar`: isso mexe em um portão de verdade.
- Não instale bibliotecas, não rode `npm audit fix --force` e não mexa em outros arquivos.
- Não abra nem mostre o `secrets.py` ou o `app/.env`.
- Os arquivos da seção "Código" estão completos. Copie cada um **exatamente como está**.

## O que muda no `main.py`

1. **Comando atrasado:** hoje uma conexão lenta prende a placa, e um toque que o app já deu como perdido pode mexer no portão segundos depois. O pedido inteiro passa a ter no máximo 2 segundos para chegar, e pedido incompleto é descartado.
2. **Site malicioso se passando pela placa (DNS rebinding):** a placa só aceita pedidos cujo `Host` é o IP dela.
3. **Página da placa escondida dentro de outro site (clickjacking):** o cabeçalho `X-Frame-Options: DENY` impede isso.
4. **Robustez:** o relé é sempre solto no fim do pulso, começa desligado, e nenhum erro em um pedido derruba o servidor.

## O que muda no app

O site publicado não alcança a placa. Com a variável `VITE_MODO_DEMONSTRACAO=true`, criada no Render, o toque é simulado e um aviso fixo diz que o portão de verdade não é acionado. No meu computador, `npm run dev` continua acionando a placa como hoje.

## Passos

1. Substitua os arquivos da seção "Código".
2. Na pasta `app`, rode `npm run lint` e `npm run build`. Se algo falhar, me mostre o erro antes de mudar o código.
3. Liste os arquivos alterados e me lembre de enviar o `main.py` para a placa pelo MicroPico.

