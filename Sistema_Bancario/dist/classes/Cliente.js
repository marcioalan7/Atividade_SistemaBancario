"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cliente = void 0;
class Cliente {
    _nome;
    _cpf;
    _endereco;
    _renda;
    notificacao;
    contas = [];
    constructor(_nome, _cpf, _endereco, _renda, notificacao) {
        this._nome = _nome;
        this._cpf = _cpf;
        this._endereco = _endereco;
        this._renda = _renda;
        this.notificacao = notificacao;
    }
    get nome() {
        return this._nome;
    }
    get cpf() {
        return this._cpf;
    }
    adicionarConta(conta) {
        this.contas.push(conta);
    }
    listarContas() {
        return [...this.contas];
    }
    notificar(mensagem) {
        this.notificacao.enviar(this, mensagem);
    }
}
exports.Cliente = Cliente;
