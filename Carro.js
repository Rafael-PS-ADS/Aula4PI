class Carro{
    modelo;
    cor;

    constructor(modelo, cor) {
    this.modelo = modelo;
    this.cor = cor;
    }
}

const meuCarro = new Carro("Fusca", "Azul");

console.log(`Meu carro é um ${meuCarro.modelo} de cor ${meuCarro.cor}`);

const meuCarro2 = new Carro("Gol", "Prata");

console.log(`Meu carro é um ${meuCarro2.modelo} de cor ${meuCarro2.cor}`);