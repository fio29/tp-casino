import JuegosDeCasino from "./JuegosDeCasino.js";

class Ruleta extends JuegosDeCasino {
    constructor(nombre, seccion, mesas, apuestaMaxima) {
        super(nombre, seccion, mesas);

        this.apuestaMaxima = apuestaMaxima;
    }

info() {
    return `${super.info()}, Apuesta maxima: ${this.apuestaMaxima}`;
}
}

export default Ruleta;