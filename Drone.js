class Drone{
    marca;
    modelo;
    cor;
    helice;
    altitude = 0;
    velocidade = 0;

    constructor(modelo){
        this.modelo = modelo;
        this.cor = "Rosa";
        this.marca = "Senac";
        this.helice = 4;
    }

    decolar(){
        this.altitude = 10;
        console.log(`${this.modelo} decolou! - Altitude: ${this.altitude}m`);
    }
    subir(){
        this.altitude += 5;
    }
    descer(){
        this.altitude -= 5;
    }
    pousar(){
        this.altitude = 0;
        console.log(`${this.modelo} pousou! - Altitude: ${this.altitude}m`);
    }

    acelerar(...args){

        if(args.length === 0){

            this.velocidade += 10;
            console.log(`Velocidade: ${this.velocidade}km/h`);
        } else if(args.length === 1){
            this.velocidade += args[0];
            console.log(`Velocidade: ${this.velocidade}km/h`);
        } else {
            console.log("Erro: Parâmetros inválidos!");
        }
    }
}

const meuDrone = new Drone("a106");
meuDrone.cor = "Laranja";
meuDrone.decolar();
meuDrone.acelerar();
meuDrone.pousar();

console.log(meuDrone.marca);
console.log(meuDrone.cor);

const meuDroneRodizio = new Drone("a105");
meuDroneRodizio.decolar();
meuDroneRodizio.acelerar();
meuDroneRodizio.acelerar(15);
meuDroneRodizio.pousar();

meuDroneRodizio.cor = "Amarelo";
console.log(`Drone do rodízio - ${meuDroneRodizio.cor}`);