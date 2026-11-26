export class ValorInvalidoException extends Error {
    constructor() {
        super("Valor inválido para a operação.");
        this.name = "ValorInvalidoException";
    }
}

export class ContaBloqueadaException extends Error {
    constructor() {
        super("A conta está bloqueada.");
        this.name = "ContaBloqueadaException";
    }
}

export class SaldoInsuficienteException extends Error {
    constructor(public falta: number) {
        super(`Saldo insuficiente. Faltam R$ ${falta.toFixed(2)}.`);
        this.name = "SaldoInsuficienteException";
    }
}

export class LimiteDiarioExcedidoException extends Error {
    constructor() {
        super("Limite diário de saque excedido.");
        this.name = "LimiteDiarioExcedidoException";
    }
}
