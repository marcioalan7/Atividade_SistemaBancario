import { INotificacao } from "../interfaces/INotificacoes";
import { Cliente } from "./Cliente";

export class NotificacaoApp implements INotificacao {
    enviar(cliente: Cliente, mensagem: string): void {
        console.log(`Notificação no aplicativo de ${cliente.nome}: ${mensagem}`);
    }
}
