

class Camaras {
    constructor(marca, tipo) {
        this.marca = marca;
        this.tipo = tipo;
    }

    usarCamara() {
        return `Camara ${this.marca} prendida`;
    }

observarSeccion(objetivo) {
    return `Observando: ${objetivo}`;
}
}

export default Camaras;