"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SMS = void 0;
class SMS {
    enviar(cliente, mensagem) {
        console.log(`SMS enviado para ${cliente.nome}: ${mensagem}`);
    }
}
exports.SMS = SMS;
