# Abstrações Visuais — Redes

**Português** · [English](#english)

▶ Abrir no navegador: [Pacote ↔ Socket ↔ Processo](https://kaiq-byte.github.io/how-it-really-works/networking/pacote-socket-processo.html?lang=pt) · [NETMAP](https://kaiq-byte.github.io/how-it-really-works/networking/netmap.html?lang=pt) · [rdt3.0](https://kaiq-byte.github.io/how-it-really-works/networking/rdt3.0.html?lang=pt) — todas em português e inglês.

Animações interativas que tentam tornar visíveis conceitos de sistemas e redes que normalmente só existem como texto ou diagrama estático — coisas como "o que é um socket", "como um pacote é roteado até o destino", etc.

Cada visualização é um arquivo HTML autocontido, pensado para ser aberto direto no navegador ou hospedado via GitHub Pages. Os rótulos dentro dos diagramas do rdt3.0 ficam em inglês nos dois idiomas, no estilo dos livros de redes.

## ⚠️ Aviso importante

> **Todas as animações deste repositório foram geradas com o auxílio de uma IA (Claude, da Anthropic)** e têm **finalidade puramente didática**.
>
> Elas são **abstrações simplificadas**, não simulações fiéis ou tecnicamente rigorosas do comportamento real de sistemas operacionais, redes ou protocolos. Diversos detalhes reais são **deliberadamente omitidos** para focar numa única ideia central de cada vez.
>
> **Não use este material como referência técnica definitiva.** Ele serve para construir intuição inicial sobre um conceito — para profundidade e precisão, consulte documentação oficial, RFCs, código-fonte de referência ou livros especializados da área (ex.: *TCP/IP Illustrated*, *Unix Network Programming*, *Computer Networking: A Top-Down Approach*, a documentação do kernel Linux).

Cada visualização traz também suas próprias notas de simplificação, específicas do que foi deixado de fora naquele caso particular.

## Conteúdo atual

| Visualização | Descrição | Simplificações principais |
|---|---|---|
| [`pacote-socket-processo.html`](./pacote-socket-processo.html) | Mostra por que "pacote → processo" é enganoso: entre os dois sempre existe um socket (`struct sock` no kernel). Três abas: (1) pacote chegando e sendo casado com a tabela de sockets pela 5-tupla, (2) processo lendo do socket via `read()`, (3) processo escrevendo e o kernel montando o pacote de saída via `write()`. | Sem segmentação/reassembly de TCP, sem buffers de anel/DMA/IRQ/softirqs, sem three-way handshake, sem `accept()` criando socket novo, sem controle de congestionamento. |
| [`netmap.html`](./netmap.html) | Simulador de roteamento: uma rede fictícia com clientes, roteadores, ISPs, um backbone e um servidor de aplicação. Sorteia origem e destino e anima o pacote percorrendo o caminho (BFS) até o destino — em dois modos: **envio direto** (ponto a ponto) e **envio via servidor** (requisição/processamento/resposta). | Topologia e caminhos são fictícios e simplificados (BFS simples, não roteamento real como BGP/OSPF), sem latência/perda de pacotes realista, sem representar camadas de protocolo (IP, TCP, DNS) dentro da animação. |
| [`rdt3.0.html`](./rdt3.0.html) | Transferência confiável de dados (rdt) sobre um canal que corrompe e perde pacotes. Três abas: (1) simulador interativo de **Stop-and-Wait / rdt3.0**, (2) pacotes corrompidos e **ACK/NAK**, (3) por que ACK/NAK também podem corromper e como os **números de sequência** resolvem isso. | Um pacote em trânsito por vez, sem janela deslizante (Go-Back-N / Selective Repeat), temporizador e perdas simplificados, sem cabeçalhos reais de TCP. |

## Estrutura da pasta

```
networking/
├── README.md
├── pacote-socket-processo.html
├── netmap.html
└── rdt3.0.html
```

---

## English

▶ Open in the browser: [Packet ↔ Socket ↔ Process](https://kaiq-byte.github.io/how-it-really-works/networking/pacote-socket-processo.html?lang=en) · [NETMAP](https://kaiq-byte.github.io/how-it-really-works/networking/netmap.html?lang=en) · [rdt3.0](https://kaiq-byte.github.io/how-it-really-works/networking/rdt3.0.html?lang=en) — all in English and Portuguese.

Interactive animations that try to make visible systems and networking concepts that usually exist only as text or static diagrams — things like "what is a socket" or "how a packet is routed to its destination".

Each visualization is a self-contained HTML file, meant to be opened straight in the browser or hosted on GitHub Pages. The labels inside the rdt3.0 diagrams stay in English in both languages, in the style of networking textbooks.

### ⚠️ Important note

> **All the animations in this folder were generated with the help of an AI (Claude, by Anthropic)** and are **purely didactic**.
>
> They are **simplified abstractions**, not faithful or technically rigorous simulations of how real operating systems, networks or protocols behave. Many real details are **deliberately left out** to focus on a single central idea at a time.
>
> **Don't use this material as a definitive technical reference.** It is meant to build a first intuition about a concept — for depth and precision, see official documentation, RFCs, reference source code or specialized books (e.g. *TCP/IP Illustrated*, *Unix Network Programming*, *Computer Networking: A Top-Down Approach*, the Linux kernel documentation).

Each visualization also has its own notes on what was simplified in that particular case.

### Current content

| Visualization | Description | Main simplifications |
|---|---|---|
| [`pacote-socket-processo.html`](./pacote-socket-processo.html) | Shows why "packet → process" is misleading: there is always a socket in between (`struct sock` in the kernel). Three tabs: (1) a packet arriving and being matched against the socket table by its 5-tuple, (2) the process reading from the socket via `read()`, (3) the process writing and the kernel building the outgoing packet via `write()`. | No TCP segmentation/reassembly, no ring buffers/DMA/IRQ/softirqs, no three-way handshake, no `accept()` creating a new socket, no congestion control. |
| [`netmap.html`](./netmap.html) | Routing simulator: a fictional network with clients, routers, ISPs, a backbone and an application server. It picks a random source and destination and animates the packet along the path (BFS) — in two modes: **direct send** (peer to peer) and **send through the server** (request/processing/response). | Topology and paths are fictional and simplified (plain BFS, not real routing like BGP/OSPF), no realistic latency/packet loss, no protocol layers (IP, TCP, DNS) shown in the animation. |
| [`rdt3.0.html`](./rdt3.0.html) | Reliable data transfer (rdt) over a channel that corrupts and loses packets. Three tabs: (1) an interactive **Stop-and-Wait / rdt3.0** simulator, (2) corrupted packets and **ACK/NAK**, (3) why ACK/NAK can be corrupted too and how **sequence numbers** solve it. | One packet in flight at a time, no sliding window (Go-Back-N / Selective Repeat), simplified timer and loss, no real TCP headers. |
