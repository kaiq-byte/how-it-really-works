# How It Really Works

**English** · [Português](#português)

Interactive, visual explanations of computer science concepts that usually live only as text or static diagrams: what a filesystem actually does with your file, where a variable sits in memory, how a packet finds its way to a process.

Every visualization is a self-contained web page, available in **English and Portuguese** (PT / EN switch in the corner of each page). No install, no build step: open it in the browser.

**▶ Live site: https://kaiq-byte.github.io/how-it-really-works/**

## Contents

| Topic | Visualization | What it shows |
|---|---|---|
| Operating systems | [The disk doesn't know what a file is](filesystem/) | How a filesystem turns files and directories into metadata and blocks on disk. |
| Memory | [Stack & Heap simulator](memory/) | Declare integers, strings and arrays and watch the bytes and hex addresses written to the heap, with the pointer kept on the stack. |
| Networking | [The accept queue inside the struct](networking/dos-bytes-ao-processo.html) | Run a Python TCP server (`socket`, `bind`, `listen`, `accept`, `recv`, `sendall`) one line at a time and watch the kernel's structs, the accept queue, the fd table and the hash tables change. |
| Networking | [NETMAP: packet routing](networking/netmap.html) | A fictional network of clients, routers, ISPs and a backbone, with packets animated hop by hop. |
| Networking | [Reliable data transfer (rdt3.0)](networking/rdt3.0.html) | Stop-and-wait, ACK/NAK, sequence numbers and timeouts over a channel that corrupts and loses packets. |

Each folder has its own README with details and the simplifications made.

## Repository layout

```
.
├── index.html       # landing page for the site
├── assets/i18n.js   # tiny PT/EN language switch shared by every page
├── filesystem/      # filesystem visualization
├── memory/          # stack & heap simulator
└── networking/      # sockets, routing, reliable data transfer
```

### How the two languages work

`assets/i18n.js` picks the language from `?lang=pt|en`, then the last choice, then the browser language. In the HTML, both versions sit side by side (`<span lang="pt">…</span><span lang="en">…</span>`) and the inactive one is hidden; in scripts, `t('texto', 'text')` returns the active one. Switching reloads the page.

These projects used to be separate repositories (`FileSystem-Visualizer`, `Basic-Stack-and-Heap-Memory-Simulator` and `Internet-Class-Visual-Abstractions`). Their commit history was kept when they were merged here.

## Important note

These are **didactic abstractions, not faithful simulations**. Many real details are left out on purpose so that each page focuses on one idea. Parts of the code and animations were made with the help of AI (Claude, by Anthropic). Use them to build intuition, and turn to official documentation, RFCs, source code and textbooks for precision.

---

## Português

Explicações visuais e interativas de conceitos de computação que normalmente só existem como texto ou diagrama estático: o que um sistema de arquivos realmente faz com o seu arquivo, onde uma variável fica na memória, como um pacote encontra o caminho até um processo.

Cada visualização é uma página web autocontida, disponível em **português e inglês** (botão PT / EN no canto de cada página). Sem instalação, sem build: é só abrir no navegador.

**▶ Site: https://kaiq-byte.github.io/how-it-really-works/**

### Conteúdo

| Tema | Visualização | O que mostra |
|---|---|---|
| Sistemas operacionais | [O disco não sabe o que é um arquivo](filesystem/) | Como um sistema de arquivos transforma arquivos e diretórios em metadados e blocos no disco. |
| Memória | [Simulador de Stack & Heap](memory/) | Declare inteiros, strings e arrays e veja os bytes e endereços hexadecimais gravados na heap, com o ponteiro guardado na stack. |
| Redes | [Fila do accept na struct](networking/dos-bytes-ao-processo.html) | Execute um servidor TCP em Python (`socket`, `bind`, `listen`, `accept`, `recv`, `sendall`) linha por linha e veja as structs do kernel, a fila do accept, a tabela de fds e as tabelas hash mudando. |
| Redes | [NETMAP: roteamento de pacotes](networking/netmap.html) | Uma rede fictícia de clientes, roteadores, ISPs e um backbone, com pacotes animados salto a salto. |
| Redes | [Transferência confiável de dados (rdt3.0)](networking/rdt3.0.html) | Stop-and-wait, ACK/NAK, números de sequência e timeouts num canal que corrompe e perde pacotes. |

Cada pasta tem seu próprio README com detalhes e as simplificações feitas.

### Como funcionam os dois idiomas

O `assets/i18n.js` escolhe o idioma por `?lang=pt|en`, depois pela última escolha e depois pelo idioma do navegador. No HTML as duas versões ficam lado a lado (`<span lang="pt">…</span><span lang="en">…</span>`) e a inativa fica escondida; nos scripts, `t('texto', 'text')` devolve a ativa. Trocar de idioma recarrega a página.

Esses projetos eram repositórios separados (`FileSystem-Visualizer`, `Basic-Stack-and-Heap-Memory-Simulator` e `Internet-Class-Visual-Abstractions`) e o histórico de commits deles foi mantido aqui.

### Aviso importante

São **abstrações didáticas, não simulações fiéis**. Muitos detalhes reais ficaram de fora de propósito para cada página focar numa ideia só. Partes do código e das animações foram feitas com ajuda de IA (Claude, da Anthropic). Use para construir intuição e recorra a documentação oficial, RFCs, código-fonte e livros para ter precisão.
