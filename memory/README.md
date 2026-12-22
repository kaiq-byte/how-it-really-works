# Simulador de Memória (Heap & Stack)

**Português** · [English](#english)

▶ **[Abrir o simulador](https://kaiq-byte.github.io/how-it-really-works/memory/?lang=pt)** — disponível em português e inglês.

Simulador visual que mostra, em duas tabelas, como uma variável seria
armazenada na **heap** (memória dinâmica) e na **stack** (memória de
pilha), incluindo os endereços em hexadecimal e os bytes gerados para
cada tipo de dado.


## Como usar

1. Escolha o **tipo da variável** no seletor: `Inteiro`, `String` ou `Array`.
2. Digite o valor no campo de texto (o campo mostra um exemplo do formato
   esperado, veja a seção abaixo).
3. Clique em **Declarar**.
4. A tabela da esquerda (**HEAP**) mostra os bytes reais gravados, endereço
   por endereço. A tabela da direita (**STACK**) mostra o ponteiro que
   aponta para o primeiro endereço do dado na heap.
5. Cada variável na heap tem um botão **deletar**, que libera os
   endereços dela (e da stack, se aplicável). Elementos que fazem parte
   de um array não têm botão próprio — só o array inteiro pode ser
   apagado de uma vez.
6. Se o valor digitado estiver fora do formato esperado, uma mensagem de
   erro aparece abaixo do campo e nada é gravado na heap.

## Formato esperado de cada entrada

| Tipo      | O que digitar                              | Exemplo              |
|-----------|---------------------------------------------|------------------------|
| Inteiro   | Um número inteiro, sem espaços               | `42` ou `-7`           |
| String    | Qualquer texto, não pode ficar vazio          | `ola mundo`             |
| Array     | Itens separados por vírgula, sem vírgula sobrando no final | `"abc",123` |

Array:
- Texto dentro de aspas duplas vira string: `"abc"`.
- `true` e `false` (sem aspas) viram booleano.
- Qualquer coisa que pareça número vira número.
- Não deixe uma vírgula sobrando no final (`1,2,`) nem um item vazio no
  meio (`1,,3`) — a validação bloqueia os dois casos antes de gravar na heap.
- Arrays dentro de arrays (`1,[2,3]`) não são suportados.

Endereços são guardados em um byte para simplificação

## O que foi feito por IA

- **Parser** da entrada de Array (função `parseArray`).
- **Validação dos dados** de entrada, para o programa não quebrar com
  valores mal formatados (`validaInteiro`, `validaString`, `validaArray`,
  e a exibição da mensagem de erro).
- **CSS** (`style.css`), do zero — o arquivo estava vazio.

**O restante da lógica foi feito totalmente por mim** 

## Isso foi criado apenas pra ser um simulador simples, não há tanta rigorosidade e tratamentos

---

## English

▶ **[Open the simulator](https://kaiq-byte.github.io/how-it-really-works/memory/?lang=en)** — available in English and Portuguese.

A visual simulator that shows, in two tables, how a variable would be stored on the **heap** (dynamic memory) and on the **stack**, including the hexadecimal addresses and the bytes produced for each data type.

### How to use

1. Pick the **variable type** in the selector: `Integer`, `String` or `Array`.
2. Type the value in the text field (the field shows an example of the expected format; see the section below).
3. Click **Declare**.
4. The left table (**HEAP**) shows the actual bytes written, address by address. The right table (**STACK**) shows the pointer to the first address of the data on the heap.
5. Each variable on the heap has a **delete** button, which frees its addresses (and the stack entry, if any). Elements that are part of an array have no button of their own — only the whole array can be deleted at once.
6. If the value is not in the expected format, an error message appears below the field and nothing is written to the heap.

### Expected format for each input

| Type      | What to type                                   | Example              |
|-----------|-------------------------------------------------|----------------------|
| Integer   | A whole number, no spaces                       | `42` or `-7`         |
| String    | Any text, can't be empty                        | `hello world`        |
| Array     | Items separated by commas, no trailing comma    | `"abc",123`          |

Array:
- Text inside double quotes becomes a string: `"abc"`.
- `true` and `false` (no quotes) become booleans.
- Anything that looks like a number becomes a number.
- Don't leave a trailing comma (`1,2,`) or an empty item in the middle (`1,,3`) — validation blocks both before anything is written to the heap.
- Nested arrays (`1,[2,3]`) are not supported.

Addresses are stored in a single byte, for simplicity.

### What was made by AI

- The **parser** for the Array input (`parseArray` function).
- **Input validation**, so the program doesn't break on badly formatted values (`validaInteiro`, `validaString`, `validaArray`, and showing the error message).
- The **CSS** (`style.css`), from scratch — the file was empty.

**The rest of the logic was written entirely by me.**

### This was made to be a simple simulator; it is not especially rigorous and doesn't handle every case
