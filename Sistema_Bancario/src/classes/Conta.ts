import { Cliente } from "./Cliente";

import {
    ValorInvalidoException,
    ContaBloqueadaException,
    SaldoInsuficienteException,
    LimiteDiarioExcedidoException
} from "../exceptions/bancoExceptions";

export class Conta {

    private saldo: number;
    private bloqueada: boolean = false;
    private totalSacadoHoje: number = 0;

    constructor(
        private numero: number,
        private agencia: number,
        private dataAbertura: Date,
        saldoInicial: number,
        private titular: Cliente,
        private limiteDiario: number = 500
    ) {
        this.saldo = saldoInicial;
        titular.adicionarConta(this);
    }

    get numeroConta(): number {
        return this.numero;
    }

    get saldoAtual(): number {
        return this.saldo;
    }

    get cliente(): Cliente {
        return this.titular;
    }

    consultarSaldo(): number {
        return this.saldo;
    }

    depositar(valor: number): void {
        if (!Number.isFinite(valor) || valor <= 0) {
            throw new ValorInvalidoException();
        }

        this.saldo += valor;
    }

    sacar(valor: number): void {

        if (!Number.isFinite(valor) || valor <= 0) {
            throw new ValorInvalidoException();
        }

        if (this.bloqueada) {
            throw new ContaBloqueadaException();
        }

        if (valor > this.saldo) {
            const falta = valor - this.saldo;
            throw new SaldoInsuficienteException(falta);
        }

        if (this.totalSacadoHoje + valor > this.limiteDiario) {
            throw new LimiteDiarioExcedidoException();
        }

        this.saldo -= valor;
        this.totalSacadoHoje += valor;

        console.log(`Saque de R$ ${valor.toFixed(2)} realizado!`);
    }

    bloquear(): void {
        this.bloqueada = true;
    }

    desbloquear(): void {
        this.bloqueada = false;
    }

    reiniciarLimiteDiario(): void {
        this.totalSacadoHoje = 0;
    }
}
