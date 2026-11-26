"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Banco = void 0;
class Banco {
    realizarSaque(conta, valor) {
        try {
            conta.sacar(valor);
            return true;
        }
        catch (erro) {
            if (erro instanceof Error) {
                console.log(`ERRO: ${erro.message}`);
                conta.cliente.notificar(erro.message);
            }
            return false;
        }
    }
    realizarDeposito(conta, valor) {
        try {
            conta.depositar(valor);
            console.log("Depósito realizado com sucesso!");
            return true;
        }
        catch (erro) {
            if (erro instanceof Error) {
                console.log(`ERRO: ${erro.message}`);
                conta.cliente.notificar(erro.message);
            }
            return false;
        }
    }
    consultarSaldo(conta) {
        console.log(`Saldo da conta ${conta.numeroConta}: R$ ${conta.consultarSaldo().toFixed(2)}`);
    }
}
exports.Banco = Banco;
