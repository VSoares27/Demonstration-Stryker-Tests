const { calcularDesconto, calcularFrete } = require('../src/pedido');

describe('Testes iniciais (100% de cobertura)', () => {
  const clienteComum = { vip: false, anosDeCadastro: 0 };

  test('lança erro para valor inválido', () => {
    expect(() => calcularDesconto(-10, clienteComum)).toThrow();
  });

  test('aplica 10% em compras grandes', () => {
    expect(calcularDesconto(500, clienteComum)).toBe(50);
  });

  test('cliente VIP antigo recebe desconto', () => {
    const desconto = calcularDesconto(50, { vip: true, anosDeCadastro: 5 });
    expect(desconto).toBeGreaterThan(0);
  });

  test('frete grátis para compras altas', () => {
    expect(calcularFrete(300, 10)).toBe(0);
  });

  test('calcula frete para compras baixas', () => {
    expect(calcularFrete(50, 10)).toBeDefined();
  });
});