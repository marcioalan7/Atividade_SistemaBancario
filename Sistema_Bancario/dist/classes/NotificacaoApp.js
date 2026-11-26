"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificacaoApp = void 0;
class NotificacaoApp {
    enviar(cliente, mensagem) {
        console.log(`Notificação no aplicativo de ${cliente.nome}: ${mensagem}`);
    }
}
exports.NotificacaoApp = NotificacaoApp;
