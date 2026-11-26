import { Cliente } from '../classes/Cliente'

export interface INotificacao{
    enviar(cliente: Cliente, mensagem: string):void
}