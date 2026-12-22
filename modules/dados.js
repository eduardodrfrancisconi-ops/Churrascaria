//implementando JSON
const salvoDados = localStorage.getItem('vendasFrangos')
const salvoEntregues = localStorage.getItem('entregues')

export const dados = salvoDados ? JSON.parse(salvoDados) : { //JSON.parse(text) -> transf text em obj
    estoque: {
        frango: 0,
        peito: 0, 
        costela: 0, 
        sobrecoxa: 0, 
        joelho: 0, 
        costelinha: 0,
        cupim: 0
    },
    pedidos: [],
    preco: {
        frango: 0,
        peito: 0, 
        costela: 0, 
        sobrecoxa: 0, 
        joelho: 0, 
        costelinha: 0,
        cupim: 0
    },
    precoVenda: {
        frango: 0,
        peito: 0, 
        costela: 0, 
        sobrecoxa: 0, 
        joelho: 0, 
        costelinha: 0,
        cupim: 0
    }
}
//não tem .estoque O porquê, n pergunte
//cria estoque novo p não dar undefined
if (!dados.estoque) {
    dados.estoque = {
        frango: 0,
        peito: 0, 
        costela: 0, 
        sobrecoxa: 0, 
        joelho: 0, 
        costelinha: 0,
        cupim: 0
    }
}
if (!dados.preco) {
    dados.preco = {
        frango: 0,
        peito: 0, 
        costela: 0, 
        sobrecoxa: 0, 
        joelho: 0, 
        costelinha: 0,
        cupim: 0
    }
}
if (!dados.precoVenda) {
    dados.precoVenda = {
        frango: 0,
        peito: 0, 
        costela: 0, 
        sobrecoxa: 0, 
        joelho: 0, 
        costelinha: 0,
        cupim: 0
    }
}

export const entregues = salvoEntregues ? JSON.parse(salvoEntregues) : []

export function salvarDados() {
    //JSON.stringify transf o obj em texto p guardar
    localStorage.setItem('vendasFrangos', JSON.stringify(dados)) //guarda (em x, guarda y)
    localStorage.setItem('entregues', JSON.stringify(entregues))
} 