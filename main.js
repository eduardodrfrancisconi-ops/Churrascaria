
import {selecionar, atualizarSelect, selectEntregue, atualizarTotais} from './modules/selecionar.js'
import {alterar, excluir, entregue, excluirTipo} from './modules/mudar-pedido.js'
import {definirEstoque, mostrarEstoque, carregarTipos, atualizarEstoque, definirCompra, mostrarCompra, definirVenda, mostrarVenda} from './modules/estoque.js'
import {adicionar, adicionarItem} from './modules/adicionarPedido.js'
import { salvarDados, dados, entregues } from './modules/dados.js'

//os botoes não funcionam mais no html, tem q ser aq agr . Liga dom ID
document.getElementById('BdefinirEstoque').addEventListener('click', definirEstoque)
document.getElementById('BadicionarItem').addEventListener('click', adicionarItem)
document.getElementById('Badicionar').addEventListener('click', adicionar)
document.getElementById('Bselecionar').addEventListener('click', selecionar)
document.getElementById('Balterar').addEventListener('click', alterar)
document.getElementById('excluirTipo').addEventListener('click', excluirTipo)
document.getElementById('Bexcluir').addEventListener('click', excluir)
document.getElementById('Bentregue').addEventListener('click', entregue)
document.getElementById('Bcompra').addEventListener('click', definirCompra)
document.getElementById('Bvenda').addEventListener('click', definirVenda)

carregarTipos() 
mostrarEstoque()
mostrarCompra()
mostrarVenda()
atualizarSelect()
selectEntregue()
salvarDados()
atualizarTotais()

//botão backup =>
document.getElementById('Bbackup').addEventListener('click', () => {
    //1. junta td em um obj só, p 1 arq só
    const backupCompleto = {
        estoque: dados.estoque,
        pedidos: dados.pedidos,
        entregues: entregues,
        totalVendas: {},
        lucroTotais: {}
    }
    //limpar localStorage
    backupCompleto.totalVendas = backupCompleto.totalVendas || {}
    backupCompleto.lucroTotais = backupCompleto.lucroTotais || {}
    //preencher totais{} para backup
    entregues.forEach(function(a) {
        (a.itens || []).forEach(function(i) {
            if (!backupCompleto.totalVendas[i.tipo]) backupCompleto.totalVendas[i.tipo] = 0
            backupCompleto.totalVendas[i.tipo] += Number(i.qtd) || 0
        })
    })
    //preencher lTotais{} p backup
    for(let tipo in backupCompleto.totalVendas) {
        let qtd = backupCompleto.totalVendas[tipo]
        let lucro =  dados.precoVenda[tipo] * qtd - dados.preco[tipo]
        backupCompleto.lucroTotais[tipo] = lucro
    }
    let c = 0
    for(let tipo in backupCompleto.lucroTotais) {
        c += backupCompleto.lucroTotais[tipo]
    }
    backupCompleto.lucroTotais['total'] = c

    //2. transf obj em text bnt
    const textoBackup = JSON.stringify(backupCompleto, null, 2)
    //3. cria arq d vdd na memória
    const arquivoBackup = new Blob([textoBackup], {type: 'application/json'})
    //4. cria link TEMPORARIO para baixar
    const linkBackup = document.createElement('a')
    linkBackup.href = URL.createObjectURL(arquivoBackup)
    linkBackup.download = 'backup-carnes.json' //nome arq

    linkBackup.click()
    URL.revokeObjectURL(linkBackup.href) //limpa a memória
})

//recuperar backup
const inputArquivo = document.getElementById('arquivoBackup')
//Quando clicar em restaurar, abre janela p escolher arquivo
document.getElementById('Brestaurar').addEventListener('click', () => {
    inputArquivo.click() //abre file
})

//quando escolher arq, ele lê
inputArquivo.addEventListener('change', () => {
    const arquivo = inputArquivo.files[0]
    if (!arquivo) {
        return
    }
    const leitor = new FileReader()

    leitor.onload = () => {
        try {
            const dadosDoBackup = JSON.parse(leitor.result) //transf em obj
            if (dadosDoBackup.estoque) { //se sim. s n, quebra
                dados.estoque = dadosDoBackup.estoque
            } if (dadosDoBackup.pedidos) {
                dados.pedidos = dadosDoBackup.pedidos
            } if (dadosDoBackup.entregues) {
                entregues.length = 0 //n pode entregues = ..., pois é array const
                entregues.push(...dadosDoBackup.entregues) // (...) 'desempacota a lista e empurra dentro um por um, ao invés de 1 vez, p n ficar td um mesmo pedido'
            }

            salvarDados()
            atualizarEstoque()
            atualizarSelect()
            selectEntregue()
            atualizarTotais()
            alert('Backup restaurado com sucesso!')
        } catch (e) {
            console.log('Erro : ', e)
            console.log('Conteudo do ARQ : ', leitor.result)
            alert('este arq n é um backup válido. Erro : ' + e.message)
        }
        inputArquivo.value = ''
    }
    leitor.readAsText(arquivo) //manda lero arquivo como texto
})