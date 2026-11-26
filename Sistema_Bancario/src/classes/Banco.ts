import { Conta } from "./Conta";

export class Banco {

    realizarSaque(conta: Conta, valor: number): boolean {

        try {
            conta.sacar(valor);

            return true;

        } catch (erro) {

            if (erro instanceof Error) {
                console.log(`ERRO: ${erro.message}`);

                conta.cliente.notificar(erro.message);
            }

            return false;
        }
    }

    realizarDeposito(conta: Conta, valor: number): boolean {

        try {
            conta.depositar(valor);
            console.log("Depósito realizado com sucesso!");

            return true;

        } catch (erro) {

            if (erro instanceof Error) {
                console.log(`ERRO: ${erro.message}`);
                conta.cliente.notificar(erro.message);
            }

            return false;
        }
    }

    consultarSaldo(conta: Conta): void {
        console.log(
            `Saldo da conta ${conta.numeroConta}: R$ ${conta.consultarSaldo().toFixed(2)}`
        );
    }
}
