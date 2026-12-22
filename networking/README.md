# Abstrações Visuais — Redes

**Português** · [English](#english)

▶ Abrir no navegador: [Fila do accept na struct](https://kaiq-byte.github.io/how-it-really-works/networking/dos-bytes-ao-processo.html?lang=pt) · [NETMAP](https://kaiq-byte.github.io/how-it-really-works/networking/netmap.html?lang=pt) · [rdt3.0](https://kaiq-byte.github.io/how-it-really-works/networking/rdt3.0.html?lang=pt) — todas em português e inglês.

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
| [`dos-bytes-ao-processo.html`](./dos-bytes-ao-processo.html) | Um depurador passo a passo: cada seta executa uma linha de um servidor TCP em Python (`socket`, `bind`, `listen` e um `for` com `accept`, `recv`, `sendall`) atendendo 4 clientes. Ao lado aparecem as structs do kernel Linux abertas (`sock`, `inet_sock`, `inet_connection_sock`, `tcp_sock` do socket que escuta e de cada conexão), a fila de SYN, a `icsk_accept_queue`, a tabela de fds e as tabelas hash (`bhash`, `lhash2`, `ehash`) mudando a cada linha. Mostra por que o processo dorme no `accept`/`recv`, quem o acorda e por que `c.fileno()` alterna 4, 5, 4, 5. | Só os campos principais das structs, valores ilustrativos (números de sequência relativos, RTT aproximado), cliente e servidor na mesma máquina, sem retransmissão, sem perda de pacotes e sem o fechamento completo das conexões. |
| [`netmap.html`](./netmap.html) | Simulador de roteamento: uma rede fictícia com clientes, roteadores, ISPs, um backbone e um servidor de aplicação. Sorteia origem e destino e anima o pacote percorrendo o caminho (BFS) até o destino — em dois modos: **envio direto** (ponto a ponto) e **envio via servidor** (requisição/processamento/resposta). | Topologia e caminhos são fictícios e simplificados (BFS simples, não roteamento real como BGP/OSPF), sem latência/perda de pacotes realista, sem representar camadas de protocolo (IP, TCP, DNS) dentro da animação. |
| [`rdt3.0.html`](./rdt3.0.html) | Transferência confiável de dados (rdt) sobre um canal que corrompe e perde pacotes. Três abas: (1) simulador interativo de **Stop-and-Wait / rdt3.0**, (2) pacotes corrompidos e **ACK/NAK**, (3) por que ACK/NAK também podem corromper e como os **números de sequência** resolvem isso. | Um pacote em trânsito por vez, sem janela deslizante (Go-Back-N / Selective Repeat), temporizador e perdas simplificados, sem cabeçalhos reais de TCP. |

## Estrutura da pasta

```
networking/
├── README.md
├── dos-bytes-ao-processo.html
├── netmap.html
└── rdt3.0.html
```

---

## English

▶ Open in the browser: [The accept queue inside the struct](https://kaiq-byte.github.io/how-it-really-works/networking/dos-bytes-ao-processo.html?lang=en) · [NETMAP](https://kaiq-byte.github.io/how-it-really-works/networking/netmap.html?lang=en) · [rdt3.0](https://kaiq-byte.github.io/how-it-really-works/networking/rdt3.0.html?lang=en) — all in English and Portuguese.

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
| [`dos-bytes-ao-processo.html`](./dos-bytes-ao-processo.html) | A step-by-step debugger: each arrow runs one line of a Python TCP server (`socket`, `bind`, `listen` and a `for` loop with `accept`, `recv`, `sendall`) serving 4 clients. Next to it you see the Linux kernel structs laid open (`sock`, `inet_sock`, `inet_connection_sock`, `tcp_sock` for the listening socket and for each connection), the SYN queue, the `icsk_accept_queue`, the fd table and the hash tables (`bhash`, `lhash2`, `ehash`) changing line by line. Shows why the process sleeps in `accept`/`recv`, what wakes it up, and why `c.fileno()` alternates 4, 5, 4, 5. | Only the main struct fields, illustrative values (relative sequence numbers, approximate RTT), client and server on the same machine, no retransmission, no packet loss and no full connection teardown. |
| [`netmap.html`](./netmap.html) | Routing simulator: a fictional network with clients, routers, ISPs, a backbone and an application server. It picks a random source and destination and animates the packet along the path (BFS) — in two modes: **direct send** (peer to peer) and **send through the server** (request/processing/response). | Topology and paths are fictional and simplified (plain BFS, not real routing like BGP/OSPF), no realistic latency/packet loss, no protocol layers (IP, TCP, DNS) shown in the animation. |
| [`rdt3.0.html`](./rdt3.0.html) | Reliable data transfer (rdt) over a channel that corrupts and loses packets. Three tabs: (1) an interactive **Stop-and-Wait / rdt3.0** simulator, (2) corrupted packets and **ACK/NAK**, (3) why ACK/NAK can be corrupted too and how **sequence numbers** solve it. | One packet in flight at a time, no sliding window (Go-Back-N / Selective Repeat), simplified timer and loss, no real TCP headers. |
