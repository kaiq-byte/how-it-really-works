# How It Really Works

Interactive, visual explanations of computer science concepts that usually live only as text or static diagrams: what a filesystem actually does with your file, where a variable sits in memory, how a packet finds its way to a process.

Every visualization is a self-contained web page. No install, no build step: open it in the browser.

**▶ Live site: https://kaiq-byte.github.io/how-it-really-works/**

> The visualizations themselves are written in **Portuguese**.

## Contents

| Topic | Visualization | What it shows |
|---|---|---|
| Operating systems | [The disk doesn't know what a file is](filesystem/) | How a filesystem turns files and directories into metadata and blocks on disk. |
| Memory | [Stack & Heap simulator](memory/) | Declare integers, strings and arrays and watch the bytes and hex addresses written to the heap, with the pointer kept on the stack. |
| Networking | [Packet ↔ Socket ↔ Process](networking/pacote-socket-processo.html) | Why "the packet goes to the process" is misleading: there is always a socket in between. |
| Networking | [NETMAP: packet routing](networking/netmap.html) | A fictional network of clients, routers, ISPs and a backbone, with packets animated hop by hop. |
| Networking | [Reliable data transfer (rdt3.0)](networking/rdt3.0.html) | Stop-and-wait, ACK/NAK, sequence numbers and timeouts over a channel that corrupts and loses packets. |

Each folder has its own README with details and the simplifications made.

## Repository layout

```
.
├── index.html     # landing page for the site
├── filesystem/    # filesystem visualization
├── memory/        # stack & heap simulator
└── networking/    # sockets, routing, reliable data transfer
```

These projects used to be separate repositories (`FileSystem-Visualizer`, `Basic-Stack-and-Heap-Memory-Simulator` and `Internet-Class-Visual-Abstractions`). Their commit history was kept when they were merged here.

## Important note

These are **didactic abstractions, not faithful simulations**. Many real details are left out on purpose so that each page focuses on one idea. Parts of the code and animations were made with the help of AI (Claude, by Anthropic). Use them to build intuition, and turn to official documentation, RFCs, source code and textbooks for precision.
