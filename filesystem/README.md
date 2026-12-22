# FileSystem Visualizer

**English** · [Português](#português)

▶ **[Open the visualization](https://kaiq-byte.github.io/how-it-really-works/filesystem/filesystem.html)** — available in English and Portuguese.

An interactive educational animation built with **HTML, CSS, and JavaScript** to visualize how a filesystem organizes and stores data.

The project is designed to make filesystem concepts easier to understand by turning abstract ideas such as **files, directories, blocks, metadata, and disk storage** into visual representations.

## Purpose

Filesystems are usually explained through abstract concepts, data structures, and diagrams. This project takes a more visual approach.

Instead of only reading:

> "A file is represented by metadata and references to blocks on a storage device."

you can see a simplified representation of what that means.

The goal is **education and intuition**, not to reproduce the exact internal implementation of a real operating system or filesystem.

Real filesystems are considerably more complex, and their internal behavior varies depending on the operating system, filesystem implementation, storage technology, caching mechanisms, hardware, and other factors.

For example, the animation may represent an operation as:

```text
Application
    ↓
Filesystem
    ↓
Blocks
    ↓
Disk
```

A real system involves many additional layers and mechanisms, such as:

* System calls
* Virtual File System (VFS)
* Kernel data structures
* Filesystem-specific structures
* Page cache
* Buffering
* Block I/O
* Device drivers
* Storage controllers
* Hardware-level operations
* Journaling
* Metadata management
* Caching and asynchronous operations

Therefore, **the visual sequence shown by the animation should not be interpreted as a literal representation of the exact operations performed by a real filesystem.**

The animations are intentionally simplified to help build a conceptual mental model.

## AI-Assisted Development

Parts of this project, including the **animation, code, and visual concepts**, were created or assisted by **Artificial Intelligence (AI)**.

AI was used as a tool to help create a **didactic visualization** of technical concepts.

The project is intended primarily as a learning resource and should not be treated as an authoritative technical reference.

For technically rigorous information, consult the documentation and source code of the specific operating system or filesystem being studied.

---

## Português

▶ **[Abrir a visualização](https://kaiq-byte.github.io/how-it-really-works/filesystem/filesystem.html?lang=pt)** — disponível em português e inglês.

Uma animação educacional interativa feita com **HTML, CSS e JavaScript** para visualizar como um sistema de arquivos organiza e guarda dados.

A ideia é facilitar o entendimento de conceitos de sistemas de arquivos, transformando ideias abstratas como **arquivos, diretórios, blocos, metadados e armazenamento em disco** em representações visuais.

### Objetivo

Sistemas de arquivos costumam ser explicados com conceitos abstratos, estruturas de dados e diagramas. Este projeto segue um caminho mais visual.

Em vez de só ler:

> "Um arquivo é representado por metadados e referências a blocos num dispositivo de armazenamento."

você vê uma representação simplificada do que isso significa.

O objetivo é **educação e intuição**, não reproduzir a implementação interna exata de um sistema operacional ou sistema de arquivos real.

Sistemas de arquivos reais são bem mais complexos, e o comportamento interno varia conforme o sistema operacional, a implementação do sistema de arquivos, a tecnologia de armazenamento, os mecanismos de cache, o hardware e outros fatores.

Por exemplo, a animação pode representar uma operação assim:

```text
Aplicação
    ↓
Sistema de arquivos
    ↓
Blocos
    ↓
Disco
```

Um sistema real envolve muitas camadas e mecanismos a mais, como:

* Chamadas de sistema (system calls)
* Virtual File System (VFS)
* Estruturas de dados do kernel
* Estruturas específicas de cada sistema de arquivos
* Page cache
* Buffering
* Block I/O
* Drivers de dispositivo
* Controladores de armazenamento
* Operações em nível de hardware
* Journaling
* Gerenciamento de metadados
* Cache e operações assíncronas

Por isso, **a sequência visual mostrada pela animação não deve ser interpretada como uma representação literal das operações exatas de um sistema de arquivos real.**

As animações são simplificadas de propósito, para ajudar a construir um modelo mental conceitual.

### Desenvolvimento com ajuda de IA

Partes deste projeto, incluindo **a animação, o código e os conceitos visuais**, foram criadas ou auxiliadas por **Inteligência Artificial (IA)**.

A IA foi usada como ferramenta para criar uma **visualização didática** de conceitos técnicos.

O projeto é pensado principalmente como material de estudo e não deve ser tratado como referência técnica oficial.

Para informação tecnicamente rigorosa, consulte a documentação e o código-fonte do sistema operacional ou sistema de arquivos que você está estudando.
