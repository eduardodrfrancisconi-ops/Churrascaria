export function formatarTel(telefoneLimpo) {
    return telefoneLimpo.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
}

export function limparTel(telefoneDigitado) {
    return telefoneDigitado.replace(/\D/g, '')
}

