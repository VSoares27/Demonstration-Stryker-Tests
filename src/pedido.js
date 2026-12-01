function calcularDesconto(valor, cliente) {
  if (valor <= 0) {
    throw new Error('Valor inválido');
  }

  let desconto = 0;

  // 10% de desconto em compras a partir de R$ 100
  if (valor >= 100) {
    desconto = valor * 0.1;
  }

  // Bônus de R$ 20 para clientes VIP com mais de 2 anos de cadastro
  if (cliente.vip && cliente.anosDeCadastro > 2) {
    desconto += 20;
  }

  return desconto;
}

function calcularFrete(valor, distanciaKm) {
  // Frete grátis a partir de R$ 200
  if (valor >= 200) {
    return 0;
  }
  return 10 + distanciaKm * 0.5;
}

module.exports = { calcularDesconto, calcularFrete };