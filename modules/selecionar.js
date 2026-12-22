//selecionar

import {dados, entregues} from './dados.js'
import { formatarTel } from './utils.js'
import { setItensAtuais, mostrarCarrinho } from './adicionarPedido.js' 

export function selecionar() {
    let pessoas = document.getElementById('slista') //tem q pegar toda vez, 
    if (pessoas.value === '') {
        window.alert('não há pedidos ainda')
        return// p prevenir, n executar a função se n houver ninguém p selecionar
    }
    let indice = Number(pessoas.value)
    let cliente = dados.pedidos[indice]
    document.getElementById('nome').value = cliente.nome
    document.getElementById('telefone').value = cliente.telefone
    document.getElementById('pagamento').value = cliente.pagamento

    //faz cópia para não mexer no original
    let copia = cliente.itens.map(function(item) {
        return { tipo: item.tipo, qtd: item.qtd}
    })
    setItensAtuais(copia)
    mostrarCarrinho()
}


//reconstruir select dps de ctrl + R
export function atualizarSelect() {
    let pessoas = document.getElementById('slista')
    pessoas.innerHTML = ''
    //percorrer pedidos e criar options
    dados.pedidos.forEach(function(pedido, indice) {
        if (!pedido) {
            console.log('pulando buraco, indice:', indice)
            return
        }
        const option = document.createElement('option')
        option.value = indice
        let textoItens = (pedido.itens || []).map(function(i) {
            return `${i.qtd}x ${i.tipo}`
        })
        option.textContent = `${pedido.nome} (tel ${formatarTel(pedido.telefone)}) : ${textoItens} - ${pedido.pagamento}`
        pessoas.appendChild(option)
        
    })
}

//idem, atualizar sEntregue dps de ctr + R
export function selectEntregue() {
    let sEntregue = document.getElementById('entregue')
    sEntregue.innerHTML = ''
    entregues.forEach(function(a, b) {
        if (!a) {
            console.log('pulando buraco no entregue. indice:', b)
            return
        } 
        let option = document.createElement('option')
        option.value = b
        let textoItens = (a.itens || []).map(function(i) {
            return `${i.qtd}x ${i.tipo}`
        }).join(', ')
        option.textContent = `${a.nome} (${formatarTel(a.telefone)}) : ${textoItens} - ${a.pagamento}`
        sEntregue.appendChild(option)
    })
}

export function atualizarTotais() {
    let divTotais = document.getElementById('totaisVendas')
    if (!divTotais) return

    let totais = {}
    let lucroTotais = {}
    entregues.forEach(function(a) {
        if (!a) return
        let itens = a.itens || []
        
        itens.forEach(function(i) {
            let tipo = i.tipo
            let qtd = Number(i.qtd) || 0
            if (!totais[tipo]) {
                totais[tipo] = 0
            }
            totais[tipo] += qtd
            if(!lucroTotais[tipo]) lucroTotais[tipo] = 0
            lucroTotais[tipo] += (totais[tipo] * dados.precoVenda[tipo]) - dados.preco[tipo]
        })
    })
    let html = ''
    for (let tipo in totais) {
        html +=  `<p>${tipo} : <strong>${totais[tipo]}</strong> vendas - lucro <strong>R$${lucroTotais[tipo]}</strong></p>`
    } 
    let c = 0
    for (let tipo in lucroTotais) {
        c += lucroTotais[tipo]
    } html += `<strong>lucro total : R$${c}</strong>`
    divTotais.innerHTML = html
}   