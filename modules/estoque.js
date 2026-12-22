import {dados, salvarDados} from './dados.js'

//Preenche os 2 selects que usa os tipos
export function carregarTipos() {
    let tipos = Object.keys(dados.estoque)
    for (let idSelect of ['tipoPedido', 'tipoEstoque', 'sCompra', 'sVenda']) {
        let select = document.getElementById(idSelect)
        select.innerHTML = '<option value ="">Escolha o tipo de carne</option>'

        for (let tipo of tipos) {
            let option = document.createElement('option')
            option.value = tipo
            option.textContent = tipo
            select.appendChild(option)
        }
    }
}

//mostra a lista "frango: 9, cupim..."
export function mostrarEstoque() {
    let lista = document.getElementById('listaEstoque')
    lista.innerHTML = ''

    for (let tipo of Object.keys(dados.estoque)) {
        let li = document.createElement('li')
        li.textContent = `${tipo}: ${dados.estoque[tipo]}`
        lista.appendChild(li)
    }
    mostrarCompra()
}

export function atualizarEstoque() {
    mostrarEstoque()
    mostrarCompra()
}

export function definirEstoque() {
    let tipo = document.getElementById('tipoEstoque').value
    let qtd = Number(document.getElementById('qtdEstoque').value)

    if (tipo === '') {
        window.alert('escolha o produto')
        return
    }

    if (qtd <= 0) {
        window.alert('defina um estoque válido')
        return
    }

    dados.estoque[tipo] = qtd
    salvarDados()
    mostrarEstoque()

    document.getElementById('tipoEstoque').value = ''
    document.getElementById('qtdEstoque').value = ''
    document.getElementById('qtdEstoque').focus()
}

export function definirCompra() {
    let sCompra = document.getElementById('sCompra').value
    let vCompra = Number(document.getElementById('valorCompra').value)
    if (sCompra.value === '' || vCompra <= 0) {
        alert('defina um tipo de carne e seu valor')
        return
    } 
    dados.preco[sCompra] = vCompra * dados.estoque[sCompra]
    salvarDados()
    mostrarCompra()
    document.getElementById('sCompra').value = ''
    document.getElementById('valorCompra').value = ''
}
// p definir a lista do preço d compra na 'ul'
export function mostrarCompra() {
    let compra = document.getElementById('listaCompra')
    compra.innerHTML = ''
    for (let tipo of Object.keys(dados.preco)) {
        let li = document.createElement('li')
        li.textContent = `${tipo} : R$${dados.preco[tipo]}`
        compra.appendChild(li)
    }
}

export function definirVenda() {
    let sVenda = document.getElementById('sVenda').value
    let vVenda = Number(document.getElementById('valorVenda').value)
    if (sVenda.value === '' || vVenda <= 0 ) {
        alert('escolha a carne e defina seu valor e Venda')
        return
    }
    dados.precoVenda[sVenda] = vVenda
    salvarDados()
    mostrarVenda()
    document.getElementById('sVenda').value = ''
    document.getElementById('valorVenda').value = ''
}

export function mostrarVenda() {
    let lVenda = document.getElementById('listaVenda')
    lVenda.innerHTML = ''
    for (let tipo of Object.keys(dados.precoVenda)) {
        let li = document.createElement('li')
        li.textContent  = `${tipo} : R$${dados.precoVenda[tipo]}`
        lVenda.appendChild(li)
    }
}