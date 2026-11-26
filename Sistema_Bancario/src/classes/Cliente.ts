import { Conta } from "./Conta";
import { INotificacao } from "../interfaces/INotificacoes";

export class Cliente {
    private contas: Conta[] = [];

    constructor(
        private _nome: string,
        private _cpf: string,
        private _endereco: string,
        private _renda: number,
        private notificacao: INotificacao
    ) {}

    get nome(): string {
        return this._nome;
    }

    get cpf(): string {
        return this._cpf;
    }

    get endereco(): string {
        return this._endereco;
        }

    get renda(): number {
        return this._renda;
    }

    adicionarConta(conta: Conta): void {
        this.contas.push(conta);
    }

    listarContas(): Conta[] {
        return [...this.contas];
    }

    notificar(mensagem: string): void {
        this.notificacao.enviar(this, mensagem);
    }
}
