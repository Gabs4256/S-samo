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
