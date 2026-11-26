"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Conta = void 0;
const bancoExceptions_1 = require("../exceptions/bancoExceptions");
class Conta {
    numero;
    agencia;
    dataAbertura;
    titular;
    limiteDiario;
    saldo;
    bloqueada = false;
    totalSacadoHoje = 0;
    constructor(numero, agencia, dataAbertura, saldoInicial, titular, limiteDiario = 500) {
        this.numero = numero;
        this.agencia = agencia;
        this.dataAbertura = dataAbertura;
        this.titular = titular;
        this.limiteDiario = limiteDiario;
        this.saldo = saldoInicial;
        titular.adicionarConta(this);
    }
    get numeroConta() {
        return this.numero;
    }
    get saldoAtual() {
        return this.saldo;
    }
    get cliente() {
        return this.titular;
    }
    consultarSaldo() {
        return this.saldo;
    }
    depositar(valor) {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new bancoExceptions_1.ValorInvalidoException();
        }
        this.saldo += valor;
    }
    sacar(valor) {
        // 1. Verificar se o valor é válido
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new bancoExceptions_1.ValorInvalidoException();
        }
        // 2. Verificar se a conta está bloqueada
        if (this.bloqueada) {
            throw new bancoExceptions_1.ContaBloqueadaException();
        }
        // 3. Verificar se existe saldo suficiente
        if (valor > this.saldo) {
            const falta = valor - this.saldo;
            throw new bancoExceptions_1.SaldoInsuficienteException(falta);
        }
        // 4. Verificar o limite diário
        if (this.totalSacadoHoje + valor > this.limiteDiario) {
            throw new bancoExceptions_1.LimiteDiarioExcedidoException();
        }
        // 5. Executar o saque
        this.saldo -= valor;
        this.totalSacadoHoje += valor;
        console.log(`Saque de R$ ${valor.toFixed(2)} realizado!`);
    }
    bloquear() {
        this.bloqueada = true;
    }
    desbloquear() {
        this.bloqueada = false;
    }
    reiniciarLimiteDiario() {
        this.totalSacadoHoje = 0;
    }
}
exports.Conta = Conta;
