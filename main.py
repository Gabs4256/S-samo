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




html = """<html><body style="text-align:center;font-family:sans-serif">
<h1>Portao</h1>
<a href="/abrir"><button style="font-size:40px;padding:30px">Abrir / Fechar</button></a>
</body></html>"""

s = socket.socket()
s.bind(("0.0.0.0", 80))
s.listen(1)

while True:
    conn, addr = s.accept()
    pedido = conn.recv(1024).decode()
    if "GET /abrir" in pedido:
        apertar_botao()
    conn.send("HTTP/1.1 200 OK\r\nContent-Type: text/html\r\n\r\n")
    conn.send(html)
    conn.close()