import {dados, salvarDados} from './dados.js'
import {atualizarEstoque} from './estoque.js'
import { formatarTel, limparTel } from './utils.js'

//
//
export let itensAtuais = []

//Botao 1: adicionar item => só joga no CARRINHO!!!
export function adicionarItem() {
    let tipo = document.getElementById('tipoPedido').value
    let qtd = Number(document.getElementById('pedido').value)

    if (tipo === '' || qtd <= 0) {
        window.alert('escolha o pedido e a quantidade')
        return
    }

    let jaTem = itensAtuais.find(function(item) {
        return item.tipo === tipo
    })
    let totalNoCarrinho = qtd
    if (totalNoCarrinho > dados.estoque[tipo]) {
        window.alert(`estoque insuficiente de ${tipo}. Há ${dados.estoque[tipo]}`)
        return
    }
    if (jaTem) {
        jaTem.qtd = qtd
    } else {
        itensAtuais.push({tipo: tipo, qtd: qtd})
    }

    //desenha o carrinho na tela
    mostrarCarrinho()

    document.getElementById('tipoPedido').value = ''
    document.getElementById('pedido').value = ''
}

export function mostrarCarrinho() {
    let lista = document.getElementById('listaItens')
    lista.innerHTML = ''
    for (let item of itensAtuais) {
        let li = document.createElement('li')
        li.textContent = `${item.qtd}x ${item.tipo}`
        lista.appendChild(li)
    }
}

//reconstruir todo o carrinnho assim que clicar em selecionar
export function setItensAtuais(novosItens) {
    itensAtuais = novosItens
}

//Botao 2: Adicionar pedido => fecha a compra com oq há no carrinho
export function adicionar() {
    let pessoas = document.getElementById('slista') //pq foi colocado ca DENTRO DA FUNCTION??
    let nome = document.getElementById('nome').value
    let telefoneDigitado = document.getElementById('telefone').value
    let pagamento = document.getElementById('pagamento').value
    const telefoneLimpo = limparTel(telefoneDigitado) // RegEx q tira TUDO q n é numero

    if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) { // valida se tem 10 ou 11 n° com o DDD
        alert('Coloca o telefone com DDD, ex.: (16) 99999-9999');
        return;
    }

    if (nome.length == ' ') {
        window.alert('dê nome ao cliente')
        return;
    }

    for (let item of itensAtuais) {
        if (item.qtd > dados.estoque[item.tipo]) { //por que n só estoque[item]??
            window.alert(`estoque insuficiente de ${item.tipo}`)
            return
        }
    }

    if (pagamento === '') {
        alert('defina uma forma de pagamento') 
        return;
    }

    let clienteExiste = dados.pedidos.some(function(cliente) {
        return cliente.nome === nome
    })

    if (clienteExiste) {
        window.alert('O cliente já está na lista!')
        return;
    } else {
        let cliente = {
            nome : nome,
            telefone : telefoneLimpo,
            pagamento : pagamento,
            itens: itensAtuais 
        }
        dados.pedidos.push(cliente)
        let item = document.createElement('option')
        // serve p identificar o indice numerico de certo objt (cliente)
        item.value = dados.pedidos.length -1 
        //monta texto "2x cupim, 3x joelho..."
        let textoItens = cliente.itens.map(function(i) {
            return `${i.qtd}x ${i.tipo}`
        }).join(', ')

        item.text = `${nome} ( ${formatarTel(cliente.telefone)}) : ${textoItens} - ${pagamento}`
        pessoas.appendChild(item)
        
        for (let itemPedido of cliente.itens) {
            dados.estoque[itemPedido.tipo] -= itemPedido.qtd
        }
        salvarDados()
        atualizarEstoque()
        
        document.getElementById('nome').value = ''
        document.getElementById('telefone').value = ''
        document.getElementById('pagamento').value = ''
        document.getElementById('listaItens').innerHTML = ''
        itensAtuais = []
        document.getElementById('nome').focus()
    }
}