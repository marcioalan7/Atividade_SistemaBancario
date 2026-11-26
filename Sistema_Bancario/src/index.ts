import { Cliente } from "./classes/Cliente";
import { Conta } from "./classes/Conta";
import { Banco } from "./classes/Banco";

import { SMS } from "./classes/SMS";
import { Email } from "./classes/Email";
import { NotificacaoApp } from "./classes/NotificacaoApp";

const banco = new Banco();

const cliente1 = new Cliente(
    "João Silva",
    "111.111.111-11",
    "Recife",
    3000,
    new SMS()
);

const cliente2 = new Cliente(
    "Maria Souza",
    "222.222.222-22",
    "Olinda",
    4500,
    new Email()
);

const cliente3 = new Cliente(
    "Pedro Santos",
    "333.333.333-33",
    "Jaboatão",
    5000,
    new NotificacaoApp()
);

const conta1 = new Conta(1001, 10, new Date(), 1000, cliente1);
const conta2 = new Conta(1002, 10, new Date(), 1000, cliente1);

const conta3 = new Conta(2001, 20, new Date(), 1000, cliente2);
const conta4 = new Conta(2002, 20, new Date(), 1000, cliente2);

const conta5 = new Conta(3001, 30, new Date(), 1000, cliente3);
const conta6 = new Conta(3002, 30, new Date(), 1000, cliente3);

banco.realizarSaque(conta1, -50);
banco.realizarSaque(conta1, 0);

conta2.bloquear();
conta4.bloquear();

banco.realizarSaque(conta2, 100);
banco.realizarSaque(conta4, 200);

banco.realizarSaque(conta5, 1500);
banco.realizarSaque(conta6, 1200);

const conta7 = new Conta(
    4001, 40, new Date(), 2000, cliente1, 500
);

const conta8 = new Conta(
    4002, 40, new Date(), 2000, cliente2, 500
);

banco.realizarSaque(conta7, 600);

banco.realizarSaque(conta8, 300);
banco.realizarSaque(conta8, 250);

banco.realizarSaque(conta1, 100);
banco.realizarSaque(conta3, 200);

banco.realizarDeposito(conta1, 500);
banco.realizarDeposito(conta3, 300);

banco.consultarSaldo(conta1);
banco.consultarSaldo(conta3);

console.log(
    "Contas de João:",
    cliente1.listarContas().map(conta => conta.numeroConta)
);

console.log(
    "Contas de Maria:",
    cliente2.listarContas().map(conta => conta.numeroConta)
);
