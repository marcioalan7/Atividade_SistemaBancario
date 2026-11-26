"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LimiteDiarioExcedidoException = exports.SaldoInsuficienteException = exports.ContaBloqueadaException = exports.ValorInvalidoException = void 0;
class ValorInvalidoException extends Error {
    constructor() {
        super("Valor inválido para a operação.");
        this.name = "ValorInvalidoException";
    }
}
exports.ValorInvalidoException = ValorInvalidoException;
class ContaBloqueadaException extends Error {
    constructor() {
        super("A conta está bloqueada.");
        this.name = "ContaBloqueadaException";
    }
}
exports.ContaBloqueadaException = ContaBloqueadaException;
class SaldoInsuficienteException extends Error {
    falta;
    constructor(falta) {
        super(`Saldo insuficiente. Faltam R$ ${falta.toFixed(2)}.`);
        this.falta = falta;
        this.name = "SaldoInsuficienteException";
    }
}
exports.SaldoInsuficienteException = SaldoInsuficienteException;
class LimiteDiarioExcedidoException extends Error {
    constructor() {
        super("Limite diário de saque excedido.");
        this.name = "LimiteDiarioExcedidoException";
    }
}
exports.LimiteDiarioExcedidoException = LimiteDiarioExcedidoException;
