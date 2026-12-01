const { calcularDesconto, calcularFrete } = require('../src/pedido');

// Durante a demo: troque "describe.skip" por "describe"
describe.skip('Testes que matam os mutantes', () => {
  const clienteComum = { vip: false, anosDeCadastro: 0 };

  test('valor zero é inválido, com a mensagem correta', () => {
    expect(() => calcularDesconto(0, clienteComum)).toThrow('Valor inválido');
  });

  test('abaixo de 100 não tem desconto', () => {
    expect(calcularDesconto(99.99, clienteComum)).toBe(0);
  });

  test('exatamente 100 já recebe 10%', () => {
    expect(calcularDesconto(100, clienteComum)).toBe(10);
  });

  test('VIP com mais de 2 anos recebe exatamente R$ 20', () => {
    expect(calcularDesconto(50, { vip: true, anosDeCadastro: 3 })).toBe(20);
  });

  test('VIP com exatamente 2 anos não recebe bônus', () => {
    expect(calcularDesconto(50, { vip: true, anosDeCadastro: 2 })).toBe(0);
  });

  test('cliente antigo que não é VIP não recebe bônus', () => {
    expect(calcularDesconto(50, { vip: false, anosDeCadastro: 10 })).toBe(0);
  });

  test('frete é grátis a partir de exatamente 200', () => {
    expect(calcularFrete(200, 10)).toBe(0);
  });

  test('frete = 10 fixo + 0,50 por km', () => {
    expect(calcularFrete(199.99, 10)).toBe(15);
  });
});