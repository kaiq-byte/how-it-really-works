# Simulador de Memória (Heap & Stack)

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

Dicas específicas de Array:
- Texto dentro de aspas duplas vira string: `"abc"`.
- `true` e `false` (sem aspas) viram booleano.
- Qualquer coisa que pareça número vira número.
- Não deixe uma vírgula sobrando no final (`1,2,`) nem um item vazio no
  meio (`1,,3`) — a validação bloqueia os dois casos antes de gravar na heap.
- Arrays dentro de arrays (`1,[2,3]`) não são suportados.

Se algo estiver fora desse formato, o programa agora mostra uma mensagem
de erro em vez de gravar dado incorreto ou quebrar.

## O que foi feito por IA

- **Parser** da entrada de Array (função `parseArray`).
- **Validação dos dados** de entrada, para o programa não quebrar com
  valores mal formatados (`validaInteiro`, `validaString`, `validaArray`,
  e a exibição da mensagem de erro).
- **CSS** (`style.css`), do zero — o arquivo estava vazio.

**O restante da lógica foi feito totalmente por mim** 

## Isso foi criado apenas pra ser um simulador simples, não há tanta rigorosidade e tratamentos
