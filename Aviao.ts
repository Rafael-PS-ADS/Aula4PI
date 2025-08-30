class Aviao {
    cor: string;
    velocidade: number;
    cia: string;

    constructor(cor: string, cia: string) {
        this.cor = cor;
        this.cia = cia;
    }

    acelerar(velocidade?: number) {
        if (velocidade === undefined) {
            this.velocidade += 50;
        } else {
            this.velocidade = velocidade;
        }
    }
}

const aviao1 = new Aviao("Branco", "TAM");
console.log(aviao1);