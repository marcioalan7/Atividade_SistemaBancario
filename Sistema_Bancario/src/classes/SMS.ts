import { INotificacao } from "../interfaces/INotificacoes";
import { Cliente } from "./Cliente";

export class SMS implements INotificacao {
    enviar(cliente: Cliente, mensagem: string):void {
        console.log(`SMS enviado para ${cliente.nome}: ${mensagem}`);
    }
}
