//alterar e excluir 
//Lógica : devolver td e dps tirar oq precisa

import {dados, entregues, salvarDados} from './dados.js'
import {atualizarEstoque} from './estoque.js'
import { formatarTel, limparTel } from './utils.js'
import { itensAtuais, mostrarCarrinho, setItensAtuais } from './adicionarPedido.js'
import { atualizarSelect, atualizarTotais } from './selecionar.js'

function pegarIndice() {
    let pessoas = document.getElementById('slista')
    if (pessoas.value === '') {
        alert('selecione um pedido primeiro')
        return -1
    }
    return Number(pessoas.value)
}

export function alterar() {
    let indice = pegarIndice()
    if (indice === -1) return
    
    let pessoas = document.getElementById('slista')
    if (pessoas.value === '') {
        window.alert('n ha pedidos para alterar')
            return
    }
    let cliente = dados.pedidos[indice]
    //Para cliente.itens n encher + o saco, 
    if (!cliente) {
        alert('esse pedido não existe mais. Recarregando a lista...')
        atualizarSelect()
        return
    }

    let nome = document.getElementById('nome').value
    let pagamento = document.getElementById('pagamento').value
    let telefoneLimpo = limparTel(document.getElementById('telefone').value)

    if (nome.trim() === '') {
        window.alert('dê nome ao cliente')
        return
    }
    
    if (pagamento === '') {
        alert('defina forma de pagamento')
        return
    }
    let clienteExiste = dados.pedidos.some(function(c, i) {
        return c.nome === nome && i !== indice
    })
    if (clienteExiste) {
    window.alert('ja há outro cliente com esse nome')
    return
    }  // parte essencial!!

    if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
        alert('Coloca o telefone com DDD, ex.: (16) 99999-9999')
        return
    }

    //PASSO 1: devolve oq tinha antes
    for (let itemAntigo of cliente.itens) {
        dados.estoque[itemAntigo.tipo] += itemAntigo.qtd
    }

    //PASSO 2: Checa se dá para tirar o novo
    for (let itemNovo of itensAtuais) {
        if (itemNovo.qtd > dados.estoque[itemNovo.tipo]) {
            //Se não der, desfaz a devolução para não bagunçar 
            for (let itemAntigo of cliente.itens) {
                // Não entendido a lógica
                dados.estoque[itemAntigo.tipo] -= itemAntigo.qtd
            }
            window.alert('estoque insuficiente')
            return
        } 
    }

    //PASSO 3: Pega o novo
    for (let itemNovo of itensAtuais) {
        dados.estoque[itemNovo.tipo] -= itemNovo.qtd
    }

    cliente.nome = nome
    cliente.telefone = telefoneLimpo
    cliente.pagamento = pagamento
    pessoas.options[indice].text = `${nome} (${formatarTel(cliente.telefone)}) `
    //copia o carrinho para o cliente, para não ficar ligado no mesmo array
    cliente.itens = itensAtuais.map(function(i) {
        return { tipo: i.tipo, qtd: i.qtd}
    })
    let textItens = cliente.itens.map(function(i) {
        return `${i.qtd}x ${i.tipo}`
    }).join(', ')
    pessoas.options[indice].text = `${nome} (${formatarTel(cliente.telefone)} : ${textItens} - ${pagamento})`

    salvarDados()
    atualizarEstoque()

    document.getElementById('nome').value = ''
    document.getElementById('telefone').value = ''
    document.getElementById('pagamento').value = ''
    document.getElementById('listaItens').innerHTML = ''
    setItensAtuais([])
    document.getElementById('nome').focus()
}

export function excluirTipo() {
    let indice = pegarIndice()
    if (indice === -1) {
        return
    }
    let tipo = document.getElementById('tipoPedido').value
    if (tipo === '') {
        window.alert('selecione um tipo de carne primeiro')
        return
    }
    let cliente = dados.pedidos[indice]
    //n da pra usar some() aqui, pois pergunta "tem algum?"
    let posicao = cliente.itens.findIndex(function(i) {
        return i.tipo === tipo
    })
    if (posicao === -1) {
        window.alert('n há esse tipo de carne nesse pedido')
        return
    }
    let itemRemovido = cliente.itens[posicao]
    dados.estoque[itemRemovido.tipo] += itemRemovido.qtd 
    cliente.itens.splice(itemRemovido, 1)
    let posicarCarrinho = itensAtuais.findIndex(function (i) {
        return i.tipo === tipo
    })
    if (posicarCarrinho !== -1) {
        itensAtuais.splice(posicarCarrinho, 1)
    }

    salvarDados()
    atualizarEstoque()
    mostrarCarrinho()
    atualizarSelect()

    document.getElementById('nome').value = ''
    document.getElementById('telefone').value = ''
    document.getElementById('pagamento').value = ''
    document.getElementById('listaItens').innerHTML = ''
    document.getElementById('tipoPedido').value = ''
    setItensAtuais = ([])
    document.getElementById('nome').focus()
}

export function excluir() {
    let indice = pegarIndice()
    if (indice === -1 ) {
        alert('selecione um pedido primeiro')
        return
    }

    let pessoas = document.getElementById('slista')
    let cliente = dados.pedidos[indice]
    if (!cliente) {
        alert('esse pedido não existe mais. Recarregando a lista...')
        atualizarSelect()
        return
    }
    for (let item of cliente.itens) {
        dados.estoque[item.tipo] += item.qtd
    }
    dados.pedidos.splice(indice, 1)
    //splice ( onde começar, QUANTOS apagar)
    pessoas.remove(indice) //  tira do select

    for (let i = 0; i < pessoas.options.length; i ++) {
        pessoas.options[i].value = i 
    } //i vai rodar infinitamente. quando pessoas.options.length > i, option recebe i. Quando acabar uma rodada, i ++
    salvarDados()
    atualizarEstoque()
    
    document.getElementById('nome').value = ''
    document.getElementById('telefone').value = ''
    document.getElementById('pagamento').value = ''
    document.getElementById('listaItens').innerHTML = ''
    setItensAtuais([])
    document.getElementById('nome').focus()
}

export function entregue() {
    let indice = pegarIndice()
    if (indice === -1) {
        alert('selecione um pedido primeiro p marcar como entregue')
        return
    }

    let pessoas = document.getElementById('slista')
    let cliente = dados.pedidos[indice]
    if (!cliente) {
        window.alert('encontrando cliente. Tente novamente')
        atualizarSelect()
        return
    }
    let sEntregue = document.getElementById('entregue')
    let option = document.createElement('option')
    let textoItens = cliente.itens.map(function(i) {
        return `${i.qtd}x ${i.tipo}`
    }).join(', ')

    option.text = `${cliente.nome} (${formatarTel(cliente.telefone)}) : ${textoItens} - ${cliente.pagamento}`
    sEntregue.appendChild(option)

    dados.pedidos.splice(indice, 1)
    pessoas.remove(indice)
    for (let i = 0; i < pessoas.options.length; i ++ ) {
        pessoas.options[i].value = i
    } 
    cliente.dataEntrega = new Date().toLocaleString('pt-BR')
    entregues.push(cliente)

    salvarDados()
    atualizarTotais()
    document.getElementById('nome').value = ''
    document.getElementById('telefone').value = ''
    document.getElementById('pagamento').value = ''
    document.getElementById('listaItens').innerHTML = ''
    setItensAtuais([])
    document.getElementById('nome').focus()
}