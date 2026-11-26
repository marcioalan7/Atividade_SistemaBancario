import { INotificacao } from "../interfaces/INotificacoes";
import { Cliente } from "./Cliente";

export class Email implements INotificacao {
    enviar(cliente: Cliente, mensagem: string): void {
        console.log(`E-mail enviado para ${cliente.nome}: ${mensagem}`);
    }
}
