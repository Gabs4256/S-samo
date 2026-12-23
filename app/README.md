# SéSamo: app do portão

App em React (Vite), instalável no celular como PWA.

> Por enquanto o clique no controle é só visual. Nada é enviado para a ESP32.

## Como rodar

Precisa do [Node.js](https://nodejs.org/en/download) 22.12 ou mais novo (ou 20.19+).

```bash
cd app
npm install     # baixa as bibliotecas (só na primeira vez)
npm run dev     # abre em http://localhost:5173
```

Para ver no celular, com ele no mesmo Wi-Fi do computador, use
`npm run dev -- --host` e abra no celular o endereço "Network" que aparecer.
Para **instalar** como app no celular, o site precisa estar publicado com HTTPS.

| Comando           | Para que serve                               |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Rodar enquanto você programa                 |
| `npm run lint`    | Procurar erros no código                     |
| `npm run build`   | Gerar a versão final na pasta `dist`         |
| `npm run preview` | Abrir a versão final, já com o PWA ativo     |

O `npm install` avisa sobre 4 vulnerabilidades moderadas. Elas vêm do plugin de
PWA, usado só na hora de gerar o app. Não rode `npm audit fix --force`: ele
troca o plugin por uma versão antiga.

## Organização

```
src/
├── App.jsx                 Junta a tela e a barra de opções
├── telas/TelaPrincipal     Casa + controle
├── componentes/
│   ├── Casa                Desenho da casa com o portão
│   ├── ControleRemoto      O botão, com a luz verde
│   ├── BarraDeOpcoes       Barra de baixo
│   └── icones              Ícones da barra
├── hooks/useAcionamento    Regra do clique (liga e apaga a luz)
└── estilos/global.css      Cores e estilos gerais
```

Cada componente tem o próprio arquivo `.module.css`, que só vale para ele.
