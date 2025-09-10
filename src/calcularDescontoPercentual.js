function calcularDescontoValorCompra(valorCompra, desconto){
    const resultadoPercentual = (valorCompra * desconto)/100;
    const resultadoCompra = valorCompra - resultadoPercentual;
    return resultadoCompra;
}

module.exports = {
    calcularDescontoValorCompra
}