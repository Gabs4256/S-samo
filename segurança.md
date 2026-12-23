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

## Código

### `main.py`

```python
from machine import Pin
import time
import network
import socket
from secrets import nome_wifi, senha_wifi


# o Pin 2 testa pelo led, o 26 liga para o rele
# Value 0 desliga o pin e o 1 liga 
rele = Pin(26, Pin.OUT, value=0)

def apertar_botao():
    # O finally solta o botao mesmo se algo falhar no meio do pulso
    try:
        rele.value(1)
        time.sleep(0.5)
    finally:
        rele.value(0)


wifi = network.WLAN(network.STA_IF)
wifi.active(False)
wifi.active(True)
wifi.connect(nome_wifi, senha_wifi)

while not wifi.isconnected():
    time.sleep(0.5)

print("Conectado: ", wifi.ifconfig()[0])


# Tempo minimo, em milissegundos, entre dois acionamentos.
# O mesmo botao abre, para e fecha: um toque repetido inverteria o portao.
INTERVALO_MINIMO_MS = 2000
ultimo_acionamento = None

# Tempo maximo para receber o pedido inteiro. Precisa ser menor que os 5 segundos
# que o app espera: um pedido velho nao pode mexer no portao depois.
LIMITE_LEITURA_MS = 2000

html = """<html><head><meta name="viewport" content="width=device-width"></head>
<body style="text-align:center;font-family:sans-serif">
<h1>Portao</h1>
<button style="font-size:40px;padding:30px"
onclick="fetch('/acionar',{method:'POST',headers:{'X-SeSamo':'1'}})">Abrir / Fechar</button>
</body></html>"""


def ler_pedido(conn):
    # O pedido pode chegar em pedacos: le ate a linha vazia que fecha o cabecalho
    inicio = time.ticks_ms()
    pedido = b""
    while b"\r\n\r\n" not in pedido:
        restante = LIMITE_LEITURA_MS - time.ticks_diff(time.ticks_ms(), inicio)
        if restante <= 0 or len(pedido) >= 4096:
            raise OSError("pedido lento ou grande demais")
        conn.settimeout(restante / 1000)
        parte = conn.recv(1024)
        if not parte:
            raise OSError("pedido incompleto")
        pedido += parte
    conn.settimeout(2)
    return pedido.lower()


def pedido_recente():
    if ultimo_acionamento is None:
        return False
    passado = time.ticks_diff(time.ticks_ms(), ultimo_acionamento)
    # O relogio da placa da a volta em alguns dias e a conta pode ficar negativa
    return 0 <= passado < INTERVALO_MINIMO_MS


def responder(conn, status, tipo, corpo):
    cabecalho = "HTTP/1.1 {}\r\nContent-Type: {}\r\nContent-Length: {}\r\nConnection: close\r\nX-Frame-Options: DENY\r\n\r\n"
    conn.sendall((cabecalho.format(status, tipo, len(corpo)) + corpo).encode())


def atender(conn):
    global ultimo_acionamento
    pedido = ler_pedido(conn)

    # So aceita pedidos feitos ao IP da propria placa. Um site malicioso pode
    # apontar o dominio dele para este IP, mas o Host continua sendo o do site.
    host = "\r\nhost: {}\r\n".format(wifi.ifconfig()[0]).encode()

    if host not in pedido:
        responder(conn, "403 Forbidden", "application/json", '{"acionado": false}')
    elif pedido.startswith(b"get / "):
        responder(conn, "200 OK", "text/html", html)
    elif not pedido.startswith(b"post /acionar "):
        responder(conn, "404 Not Found", "application/json", '{"acionado": false}')
    elif b"\r\nx-sesamo: 1\r\n" not in pedido:
        # Sem este cabecalho, qualquer site aberto no Wi-Fi de casa
        # conseguiria acionar o portao escondido. Isto nao substitui o login.
        responder(conn, "403 Forbidden", "application/json", '{"acionado": false}')
    elif pedido_recente():
        responder(conn, "429 Too Many Requests", "application/json", '{"acionado": false}')
    else:
        apertar_botao()
        ultimo_acionamento = time.ticks_ms()
        # So responde depois do pulso: e isto que acende a luz verde no app
        responder(conn, "200 OK", "application/json", '{"acionado": true}')


s = socket.socket()
s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
s.bind(("0.0.0.0", 80))
s.listen(1)

while True:
    conn, addr = s.accept()
    try:
        atender(conn)
    except Exception as erro:
        # Uma conexao que falha nao pode derrubar o servidor
        print("Erro na conexao:", erro)
    finally:
        conn.close()
```

### `app/src/servicos/portao.js`

```js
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
```

### `app/src/telas/TelaPrincipal/TelaPrincipal.jsx`

```jsx
import { Casa } from '../../componentes/Casa/Casa.jsx'
import { ControleRemoto } from '../../componentes/ControleRemoto/ControleRemoto.jsx'
import { useAcionamento } from '../../hooks/useAcionamento.js'
import { MODO_DEMONSTRACAO } from '../../servicos/portao.js'
import estilos from './TelaPrincipal.module.css'

const mensagemDeSucesso = MODO_DEMONSTRACAO ? 'Toque simulado' : 'Portão acionado'

export function TelaPrincipal() {
  const { estado, erro, acionar } = useAcionamento()

  return (
    <main className={estilos.tela}>
      <h1 className="apenas-leitor">Portão de casa</h1>

      <div className={estilos.cena}>
        <Casa className={estilos.casa} />
        <div className={estilos.controle}>
          <ControleRemoto estado={estado} aoClicar={acionar} />
        </div>
      </div>

      <p className="apenas-leitor" role="status">
        {estado === 'acionado' ? mensagemDeSucesso : ''}
      </p>

      <p className={`${estilos.aviso} ${estilos.erro}`} role="alert">
        {erro}
      </p>

      {MODO_DEMONSTRACAO && (
        <p className={estilos.aviso}>Demonstração: o portão de verdade não é acionado.</p>
      )}
    </main>
  )
}
```

### `app/src/telas/TelaPrincipal/TelaPrincipal.module.css`

```css
.tela {
  container-type: size;
  position: relative;
  display: grid;
  place-items: center;
}

/* A cena tem proporção fixa (400 x 470) e cresce até encostar na largura
   ou na altura livre. Assim o desenho é o mesmo em qualquer celular.
   Os 7.5rem guardam o espaço do aviso. */
.cena {
  position: relative;
  width: min(86cqw, (100cqh - 7.5rem) * 400 / 470, 480px);
  aspect-ratio: 400 / 470;
}

.casa {
  position: absolute;
  inset: 0 0 auto;
  width: 100%;
}

.controle {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 34%;
  transform: translateX(-50%);
}

.aviso {
  position: absolute;
  right: 24px;
  bottom: 0;
  left: 24px;
  margin: 0;
  font-weight: 600;
  line-height: 1.35;
  text-align: center;
  text-wrap: balance;
}

.erro {
  color: var(--cor-erro);
}

/* Celular deitado: falta altura e sobra largura, então o aviso vai para o lado. */
@media (orientation: landscape) and (max-height: 480px) {
  .cena {
    width: min(86cqw, 90cqh * 400 / 470);
  }

  .aviso {
    top: 50%;
    bottom: auto;
    left: calc(50% + 45cqh);
    text-align: left;
    transform: translateY(-50%);
  }
}
```
