# Tarefa: ligar o botão do app SéSamo à placa ESP32

Você está no meu projeto. Na raiz fica o `main.py` (MicroPython, roda na ESP32), e em `app/` fica o app em React + Vite. Hoje o clique no controle é só visual. Faça o clique acionar a placa pela rede de casa. Responda em português e explique o que fez passo a passo, pois estou aprendendo.

## Regras

- **Não faça commit, push nem pull request.** Os commits são meus.
- **Não acione a placa.** Não mande nenhum pedido para o IP dela nem para `/api/acionar`: isso mexe em um portão de verdade. Quem testa sou eu.
- Não instale bibliotecas e não mexa em outros arquivos.
- Os arquivos da seção "Código" estão completos. Substitua o conteúdo de cada um **exatamente como está**. Se algum tiver mudanças minhas que não aparecem no código novo, pare e me avise antes.
- Não abra nem mostre o `secrets.py`. Nunca escreva senhas ou o IP real da placa em arquivos que vão para o GitHub.

## Como deve funcionar

1. O app envia `POST /api/acionar`. O Vite repassa para `http://PLACA_IP/acionar`. O IP vem do arquivo `app/.env`, que o Git ignora.
2. A placa dá o pulso no relé e só depois responde `{"acionado": true}`.
3. Enquanto espera, as ondas do controle piscam. A luz verde só acende quando a placa confirma, e fica 2 segundos.
4. Se a placa não responder em 5 segundos, a luz fica vermelha e aparece um aviso. O app nunca tenta de novo sozinho.
5. Toques repetidos não geram outro pulso. O app ignora enquanto está ocupado, e a placa recusa dois acionamentos em menos de 2 segundos, mesmo vindos de celulares diferentes.
6. O endereço antigo `GET /abrir` deixa de existir, porque bastava abrir ou recarregar um link para acionar o portão. A página da própria placa continua funcionando, agora com `POST`.
7. A placa exige o cabeçalho `X-SeSamo`. Ele impede que outros sites acionem o portão pelo navegador, mas não é uma senha. O login vem em outra etapa.

Toda a comunicação com a placa fica em `app/src/servicos/portao.js`, para trocar pela nuvem depois.

## Passos

1. Crie ou substitua os arquivos da seção "Código".
2. Confira se o Git ignora o `app/.env` (`git check-ignore app/.env`) e o `secrets.py`.
3. Na pasta `app`, rode `npm run lint` e `npm run build`. Corrija o que falhar e me conte o que mudou.
4. No final, liste os arquivos criados e alterados e me lembre dos passos que são meus: criar o `app/.env` a partir do `.env.example`, enviar o `main.py` para a placa e testar.

