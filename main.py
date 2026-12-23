from machine import Pin
import time
import network
import socket
from secrets import nome_wifi, senha_wifi


# o Pin 2 testa pelo led, o 26 liga para o rele
# Value 0 desliga o pin e o 1 liga 
rele = Pin(26, Pin.OUT)
rele.value(0)

def apertar_botao():
    rele.value(1)
    time.sleep(0.5)
    rele.value(0)


wifi = network.WLAN(network.STA_IF)
wifi.active(False)
wifi.active(True)
wifi.connect(nome_wifi, senha_wifi)

while not wifi.isconnected():
    time.sleep(0.5)

print("Conectado: ", wifi.ifconfig()[0])


# Tempo minimo, em segundos, entre dois acionamentos.
# O mesmo botao abre, para e fecha: um toque repetido inverteria o portao.
INTERVALO_MINIMO = 2
ultimo_acionamento = time.time() - INTERVALO_MINIMO

html = """<html><head><meta name="viewport" content="width=device-width"></head>
<body style="text-align:center;font-family:sans-serif">
<h1>Portao</h1>
<button style="font-size:40px;padding:30px"
onclick="fetch('/acionar',{method:'POST',headers:{'X-SeSamo':'1'}})">Abrir / Fechar</button>
</body></html>"""


def ler_pedido(conn):
    # O pedido pode chegar em pedacos: le ate a linha vazia que fecha o cabecalho
    pedido = b""
    while b"\r\n\r\n" not in pedido and len(pedido) < 4096:
        parte = conn.recv(1024)
        if not parte:
            break
        pedido += parte
    return pedido.lower()


def responder(conn, status, tipo, corpo):
    cabecalho = "HTTP/1.1 {}\r\nContent-Type: {}\r\nContent-Length: {}\r\nConnection: close\r\n\r\n"
    conn.sendall((cabecalho.format(status, tipo, len(corpo)) + corpo).encode())


def atender(conn):
    global ultimo_acionamento
    pedido = ler_pedido(conn)

    if pedido.startswith(b"get / "):
        responder(conn, "200 OK", "text/html", html)
    elif not pedido.startswith(b"post /acionar "):
        responder(conn, "404 Not Found", "application/json", '{"acionado": false}')
    elif b"\r\nx-sesamo: 1\r\n" not in pedido:
        # Sem este cabecalho, qualquer site aberto no Wi-Fi de casa
        # conseguiria acionar o portao escondido. Isto nao substitui o login.
        responder(conn, "403 Forbidden", "application/json", '{"acionado": false}')
    elif time.time() - ultimo_acionamento < INTERVALO_MINIMO:
        responder(conn, "429 Too Many Requests", "application/json", '{"acionado": false}')
    else:
        apertar_botao()
        ultimo_acionamento = time.time()
        # So responde depois do pulso: e isto que acende a luz verde no app
        responder(conn, "200 OK", "application/json", '{"acionado": true}')


s = socket.socket()
s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
s.bind(("0.0.0.0", 80))
s.listen(1)

while True:
    conn, addr = s.accept()
    try:
        conn.settimeout(3)
        atender(conn)
    except OSError as erro:
        # Uma conexao que falha nao pode derrubar o servidor
        print("Erro na conexao:", erro)
    finally:
        conn.close()
