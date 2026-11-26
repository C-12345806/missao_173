
const {
    calcularAcrescimo,
    classificarDesempenho,
    validarJogador,
    calcularEntrega,
    converterRealParaDolar,
    calcularPedido,
    validarTamanhoSenha,
    verificarDisponibilidade,
    calcularMediaFinal
} = require('./src/operacoes.js');

// DESAFIO 1

test('deve impedir acréscimo com valor inicial zerado', () => {
    expect(() => calcularAcrescimo(0, 30)).toThrow("Dados inválidos");
});

test('deve bloquear percentual acima do permitido', () => {
    expect(() => calcularAcrescimo(15, 105)).toThrow("Dados inválidos");
});

test('deve impedir utilização de valor abaixo de zero', () => {
    expect(() => calcularAcrescimo(-15, 25)).toThrow("Dados inválidos");
});

test('deve rejeitar taxa de acréscimo negativa', () => {
    expect(() => calcularAcrescimo(15, -25)).toThrow("Dados inválidos");
});

// DESAFIO 2

describe("Verificação das categorias de desempenho", () => {

    test("Classificação máxima para nota 9.8", () => {
        expect(classificarDesempenho(9.8)).toBe("Excelente");
    });

    test("Classificação excelente para nota 9.2", () => {
        expect(classificarDesempenho(9.2)).toBe("Excelente");
    });

    test("Classificação boa para nota 7.8", () => {
        expect(classificarDesempenho(7.8)).toBe("Bom");
    });

    test("Classificação regular para nota 5.8", () => {
        expect(classificarDesempenho(5.8)).toBe("Regular");
    });

    test("Classificação insuficiente para nota 2.5", () => {
        expect(classificarDesempenho(2.5)).toBe("Insuficiente");
    });

    test("Deve reconhecer a nota máxima 10", () => {
        expect(classificarDesempenho(10)).toBe("Excelente");
    });

    test("Não deve aceitar pontuação inferior a zero", () => {
        expect(() => classificarDesempenho(-2))
            .toThrow("Nota inválida");
    });

    test("Não deve aceitar pontuação acima do limite", () => {
        expect(() => classificarDesempenho(12))
            .toThrow("Nota inválida");
    });

});

// DESAFIO 3

describe('Conferência das informações do jogador', () => {

    test('Cadastro realizado com informações corretas', () => {
        expect(validarJogador('bruno', 22, 8)).toBe(true);
    });

    test('Deve recusar nome não informado', () => {
        expect(validarJogador('', 25, 8)).toBe(false);
    });

    test('Deve recusar nome formado por espaços', () => {
        expect(validarJogador('     ', 25, 8)).toBe(false);
    });

    test('Deve bloquear jogador abaixo da idade mínima', () => {
        expect(validarJogador('bruno', 14, 8)).toBe(false);
    });

    test('Deve bloquear jogador acima da idade máxima', () => {
        expect(validarJogador('bruno', 75, 8)).toBe(false);
    });

    test('Não deve aceitar pontuação inferior a zero', () => {
        expect(validarJogador('bruno', 22, -4)).toBe(false);
    });

    test('Deve permitir pontuação zerada', () => {
        expect(validarJogador('bruno', 20, 0)).toBe(true);
    });

    test('Deve aceitar idade mínima de 18 anos', () => {
        expect(validarJogador('bruno', 18, 7)).toBe(true);
    });

    test('Deve aceitar idade dentro do limite máximo', () => {
        expect(validarJogador('bruno', 65, 12)).toBe(true);
    });

});

// DESAFIO 4

describe('Verificação dos custos de entrega', () => {

    test('Entrega gratuita para compras de 400 reais', () => {
        expect(calcularEntrega(400, 12)).toBe(0);
    });

    test('Calcula taxa para compra de 120 reais e distância de 4 km', () => {
        expect(calcularEntrega(120, 4)).toBe(10);
    });

    test('Calcula frete considerando distância de 9 km', () => {
        expect(calcularEntrega(120, 9)).toBe(18);
    });

    test('Não cobra entrega em compras de 320 reais', () => {
        expect(calcularEntrega(320, 6)).toBe(0);
    });

    test('Calcula entrega para pedido sem valor de compra', () => {
        expect(calcularEntrega(0, 7)).toBe(10);
    });

    test('Deve apresentar erro para compra com valor negativo', () => {
        expect(() => calcularEntrega(-60, 12)).toThrow('Valores inválidos');
    });

    test('Deve impedir distância negativa na entrega', () => {
        expect(() => calcularEntrega(120, -4)).toThrow('Valores inválidos');
    });

});

// DESAFIO 5

describe('Conversão de moeda brasileira para americana', () => {

    test('Converte 150 reais utilizando cotação de 5', () => {
        expect(converterRealParaDolar(150, 5)).toBe(30);
    });

    test('Converte 300 reais utilizando cotação de 6', () => {
        expect(converterRealParaDolar(300, 6)).toBe(50);
    });

    test('Retorna zero quando o valor informado é zero', () => {
        expect(converterRealParaDolar(0, 6)).toBe(0);
    });

    test('Realiza conversão com cotação de 4', () => {
        expect(converterRealParaDolar(200, 4)).toBe(50);
    });

    test('Deve rejeitar valor monetário informado como texto', () => {
        expect(() => converterRealParaDolar("150", 5))
            .toThrow("Os valores devem ser numéricos");
    });

    test('Deve rejeitar cotação informada como texto', () => {
        expect(() => converterRealParaDolar(150, "6"))
            .toThrow("Os valores devem ser numéricos");
    });

    test('Não deve converter valores negativos', () => {
        expect(() => converterRealParaDolar(-70, 5))
            .toThrow("Valores inválidos");
    });

    test('Não deve permitir cotação igual a zero', () => {
        expect(() => converterRealParaDolar(150, 0))
            .toThrow("Valores inválidos");
    });

});

// DESAFIO 6

test("Calcula corretamente o total de uma compra", () => {
    expect(calcularPedido(5, 25)).toBe(125);
});

test("Retorna resultado zerado quando não existe preço", () => {
    expect(calcularPedido(4, 0)).toBe(0);
});

test("Impede pedidos com quantidade igual a zero", () => {
    expect(() => calcularPedido(0, 15))
        .toThrow("Dados inválidos");
});

test("Realiza cálculo mesmo com preço negativo", () => {
    expect(calcularPedido(3, -8)).toBe(-24);
});

// DESAFIO 7

test("Permite cadastrar senha com seis posições", () => {
    expect(validarTamanhoSenha("xyz789")).toBe(true);
});

test("Bloqueia senha que possui apenas cinco posições", () => {
    expect(validarTamanhoSenha("xyz78")).toBe(false);
});

test("Recusa senha com doze caracteres", () => {
    expect(validarTamanhoSenha("xyz789456123")).toBe(false);
});

test("Autoriza senha contendo dez caracteres", () => {
    expect(validarTamanhoSenha("xyz7894561")).toBe(true);
});

test("Bloqueia senha que ultrapassa treze caracteres", () => {
    expect(validarTamanhoSenha("xyz7894561234")).toBe(false);
});

// Testes adicionais

test("Aceita senha contendo sete caracteres", () => {
    expect(validarTamanhoSenha("xy789ab")).toBe(true);
});

test("Rejeita senha que possui quatorze caracteres", () => {
    expect(validarTamanhoSenha("xy789abc456123")).toBe(false);
});

// DESAFIO 8

test("Libera a retirada quando o estoque supera a solicitação", () => {
    expect(verificarDisponibilidade(30, 12))
        .toBe("Retirada autorizada");
});

test("Retorna aviso quando a quantidade solicitada é maior que o estoque", () => {
    expect(verificarDisponibilidade(8, 15))
        .toBe("Estoque insuficiente");
});

test("Permite retirar exatamente toda a mercadoria disponível", () => {
    expect(verificarDisponibilidade(15, 15))
        .toBe("Retirada autorizada");
});

test("Informa indisponibilidade quando a solicitação é zero", () => {
    expect(verificarDisponibilidade(12, 0))
        .toBe("Estoque insuficiente");
});

test("Apresenta erro quando o estoque possui valor negativo", () => {
    expect(() => verificarDisponibilidade(-8, 3))
        .toThrow("Estoque inválido");
});

test("Apresenta erro quando a retirada possui quantidade negativa", () => {
    expect(() => verificarDisponibilidade(15, -5))
        .toThrow("Quantidade inválida");
});

// DESAFIO 9

test("Calcula a média de duas avaliações", () => {
    expect(calcularMediaFinal(7, 9)).toBe(8);
});

test("Retorna a pontuação máxima das avaliações", () => {
    expect(calcularMediaFinal(10, 10)).toBe(10);
});

test("Calcula corretamente quando uma das notas é zero", () => {
    expect(calcularMediaFinal(0, 6)).toBe(3);
});

test("Impede o cálculo com nota negativa", () => {
    expect(() => calcularMediaFinal(-3, 9))
        .toThrow("Notas inválidas");
});

test("Não permite avaliações acima da pontuação máxima", () => {
    expect(() => calcularMediaFinal(9, 13))
        .toThrow("Notas inválidas");
});

// Testes complementares

test("Calcula a média de avaliações com casas decimais", () => {
    expect(calcularMediaFinal(6.5, 9.5)).toBe(8);
});

test("Rejeita primeira avaliação acima de dez pontos", () => {
    expect(() => calcularMediaFinal(12, 7))
        .toThrow("Notas inválidas");
});

test("Não aceita segunda avaliação com valor negativo", () => {
    expect(() => calcularMediaFinal(9, -4))
        .toThrow("Notas inválidas");
});