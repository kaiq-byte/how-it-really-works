let heapMemory = {
    "0x1A4F": null, 
}

let stackMemory = {
    "0xFFFF": null
}

let metaData = {

}


function hexParaNumero(hex) {
    const numero = parseInt(hex, 16)
    return numero

}

function numeroParaHex(numero) {
    return '0x' + numero.toString(16).toUpperCase()

}

function charParaAscii(char) {
    return char.charCodeAt(0)
}


// 8 byte pra qualquer tipo de numero
// 1 byte para cada char
// 1 byte para boolean
// array 1 endereço pra cada ponteiro dos dados


// Reserva uma quantidade de endereços passada e retorna eles
function reservaEndereço(qntd) {
    const ultimoEndereco = Object.keys(heapMemory).at(-1)
    let ultimoEnderecoEmNumero = hexParaNumero(ultimoEndereco)
    const enderecos = []

    for (let i = 0; i< qntd; i++) {
        ultimoEnderecoEmNumero += 1
        let enderecoEmHex = numeroParaHex(ultimoEnderecoEmNumero)
        enderecos.push(enderecoEmHex)
    }

    return enderecos
}


function calcularQuantidadeEnderecos(dados) {

    if (Array.isArray(dados)) {
        let quantidade = 0

        for (const dado of dados) {
            if (typeof dado === "number") {
                quantidade += 8
            }

            if (typeof dado === "string") {
                quantidade += dado.length
            }

            if (typeof dado === "boolean") {
                quantidade += 1
            }
        }

        return quantidade
    }

    if (typeof dados === "number") {
        return 8
    }

    if (typeof dados === "string") {
        return dados.length
    }

    if (typeof dados === "boolean") {
        return 1
    }
}

function escreveStack(enderecoHeap) {

    const ultimoEndereco = Object.keys(stackMemory).at(-1)

    let ultimoEnderecoNumero = hexParaNumero(ultimoEndereco)

    ultimoEnderecoNumero -= 1

    const novoEnderecoStack = numeroParaHex(ultimoEnderecoNumero)

    stackMemory[novoEnderecoStack] = enderecoHeap

    return novoEnderecoStack
}

function escreveDados(dados) {
    if (typeof dados === "string") {
        const enderecos = reservaEndereço(calcularQuantidadeEnderecos(dados))
        metaData[enderecos[0]] = {
            "tipo": "string",
            "enderecos": enderecos
        }
        for (let i = 0; i < dados.length; i++) {
            heapMemory[enderecos[i]] = numeroParaHex(charParaAscii(dados[i]))
        }

        return enderecos
    }

    if (typeof dados == "number") {
            const enderecosCriados = reservaEndereço(calcularQuantidadeEnderecos(dados))
            metaData[enderecosCriados[0]] = {
                "tipo": "number",
                "enderecos": enderecosCriados
            }
            for (let i = 0; i < 8; i++) {
                const numeroParticionado = dados % 256
                const numeroEmHex = '0x' +  numeroParticionado.toString(16).toUpperCase()
                if (i == 0) {
                    heapMemory[enderecosCriados[i]] = numeroEmHex
                } else {
                    heapMemory[enderecosCriados[i]] = numeroEmHex
                }
            
                dados = Math.floor( dados / 256)
                
            }
            return enderecosCriados
    }
     
    if (typeof dados == "object") {
        const enderecosInciais =  []
       
        for (let dado of dados) {
            let enderecosDosDados = escreveDados(dado)
            enderecosInciais.push(enderecosDosDados[0])
        }

         const enderecosParaPonteiros = reservaEndereço(dados.length)



        for (let i = 0; i < enderecosInciais.length; i++) {
            heapMemory[enderecosParaPonteiros[i]] = enderecosInciais[i]
        }
       metaData[enderecosParaPonteiros[0]] = {
            tipo: "array",
            enderecos: enderecosParaPonteiros,
            elementos: enderecosInciais
        }

        return [[enderecosInciais], [enderecosParaPonteiros]]

    }
    
}


function apagaVariavel(enderecoInicial, isArray) {
    if (isArray) {
        for (const enderecoElemento of metaData[enderecoInicial].elementos) {

            const tipo = metaData[enderecoElemento].tipo

            apagaVariavel(enderecoElemento, tipo === "array")
        }
    }

    for (const endereco of metaData[enderecoInicial].enderecos) {
        delete heapMemory[endereco]
    }


    delete metaData[enderecoInicial]

    for (const [enderecoStack, ponteiro] of Object.entries(stackMemory)) {

        if (ponteiro === enderecoInicial) {
            delete stackMemory[enderecoStack]
            break
        }
    }

    console.log(stackMemory)
}




// html

const inputVariavel = document.getElementById('declaracao')
const inputButton = document.getElementById('declarar')
const tipoVariavel = document.getElementById('opcoes')
const heapTableBody = document.getElementById('heap-table-body')
const stackTableBody = document.getElementById('stack-table-body')

// ---------------------------------------------
// Parser da entrada de Array
// ---------------------------------------------
function parseArray(valor) {
    return valor
        .split(",")
        .map(item => {
            item = item.trim()
            if (item.startsWith('"') && item.endsWith('"')) {
                return item.slice(1, -1)
            }
            if (item === "true") return true

            if (item === "false") return false
            if (!isNaN(item)) {
                return Number(item)
            }
            return item
        })
}

// ---------------------------------------------
// Validação da entrada, para o programa não quebrar
// com dados mal formatados
// ---------------------------------------------
function validaInteiro(valor) {
    valor = valor.trim()
    if (valor === "") {
        return { valido: false, erro: "Digite um número inteiro." }
    }
    if (!/^-?\d+$/.test(valor)) {
        return { valido: false, erro: 'Só números inteiros são aceitos (ex: 42 ou -7).' }
    }
    return { valido: true }
}

function validaString(valor) {
    if (valor.trim() === "") {
        return { valido: false, erro: "O texto não pode ficar vazio." }
    }
    return { valido: true }
}

function validaArray(valor) {
    valor = valor.trim()
    if (valor === "") {
        return { valido: false, erro: "Digite ao menos um valor separado por vírgula." }
    }
    if (valor.endsWith(",")) {
        return { valido: false, erro: "Remova a vírgula sobrando no final." }
    }
    const itens = valor.split(",")
    for (const item of itens) {
        if (item.trim() === "") {
            return { valido: false, erro: "Há um item vazio entre as vírgulas." }
        }
    }
    return { valido: true }
}

function mostraErro(mensagem) {
    let erroEl = document.getElementById('mensagem-erro')
    if (!erroEl) {
        erroEl = document.createElement('div')
        erroEl.id = 'mensagem-erro'
        document.getElementById('input-variavel').insertAdjacentElement('afterend', erroEl)
    }
    erroEl.textContent = mensagem
}

function limpaErro() {
    const erroEl = document.getElementById('mensagem-erro')
    if (erroEl) erroEl.textContent = ''
}

function criaVariavelNaHeap () {

    limpaErro()

    let enderecoCriado
    if (tipoVariavel.value == "Inteiro") {
        const validacao = validaInteiro(inputVariavel.value)
        if (!validacao.valido) {
            mostraErro(validacao.erro)
            return
        }
        enderecoCriado = escreveDados(
            parseInt(inputVariavel.value)
        )[0]

    }

    if (tipoVariavel.value == "String") {
        const validacao = validaString(inputVariavel.value)
        if (!validacao.valido) {
            mostraErro(validacao.erro)
            return
        }
        enderecoCriado = escreveDados(
            inputVariavel.value
        )[0]
    }


    if (tipoVariavel.value == "Array") {
        const validacao = validaArray(inputVariavel.value)
        if (!validacao.valido) {
            mostraErro(validacao.erro)
            return
        }
        const array = parseArray(inputVariavel.value)
        enderecoCriado = escreveDados(array)[1][0][0]
    }


    escreveStack(enderecoCriado)


    console.log(heapMemory)
    console.log(stackMemory)


    renderizaHeap()
    renderizaStack()
}

function renderizaHeap() {
    heapTableBody.innerHTML = ""
    
    for ([chave, valor] of Object.entries(heapMemory)) {
        if (chave == '0x1A4F') continue  
        let createElementTr = document.createElement('tr')
        let createTdEndereco = document.createElement('td')
        let createTdValor = document.createElement('td')
        

        createTdEndereco.textContent = chave
        createTdValor.textContent = valor

        createElementTr.appendChild(createTdEndereco)
        createElementTr.appendChild(createTdValor)

        if (chave in metaData) {

            let criarBotao = true
            for (const dados of Object.values(metaData)) {

            
                if (dados.tipo === "array") {
                    if (dados.elementos.includes(chave)) {
                        criarBotao = false
                        break
                    }
                }
            }

        if (criarBotao) {
                const createDeletarButton = document.createElement("button")
                createDeletarButton.textContent = "deletar"
                createDeletarButton.setAttribute("enderecoInicial", chave)

                if (metaData[chave].tipo === "array") {
                    createDeletarButton.setAttribute("isArray", "true")
                } else {
                    createDeletarButton.setAttribute("isArray", "false")
                }

                createElementTr.appendChild(createDeletarButton)
            }
        }


        heapTableBody.appendChild(createElementTr)
    }
}

function renderizaStack() {

    stackTableBody.innerHTML = ""

    for (const [chave, valor] of Object.entries(stackMemory)) {

        // ignora o endereço inicial vazio
        if (chave == "0xFFFF") continue


        let createElementTr = document.createElement('tr')

        let createTdEndereco = document.createElement('td')
        let createTdValor = document.createElement('td')


        createTdEndereco.textContent = chave
        createTdValor.textContent = valor


        createElementTr.appendChild(createTdEndereco)
        createElementTr.appendChild(createTdValor)


        stackTableBody.appendChild(createElementTr)
    }
}

inputButton.addEventListener('click', criaVariavelNaHeap)

heapTableBody.addEventListener("click", (event) => {

    const elemento = event.target

    if (elemento.tagName === "BUTTON") {

        const endereco = elemento.getAttribute("enderecoInicial")
        const isArray = elemento.getAttribute("isArray") === "true"

        apagaVariavel(endereco, isArray)
        renderizaHeap()
        renderizaStack()
    }

})

// Dica de formato exibida no input, para orientar o que digitar em cada tipo
const dicasFormato = {
    "Inteiro": "ex: 42  ou  -7",
    "String": 'ex: ola mundo  (não deixe vazio)',
    "Array": 'ex: "abc",123'
}

function atualizaDicaInput() {
    inputVariavel.placeholder = dicasFormato[tipoVariavel.value]
}

tipoVariavel.addEventListener('change', atualizaDicaInput)
atualizaDicaInput()