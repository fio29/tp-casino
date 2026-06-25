

class Casino {
    constructor(nombre, capacidad, secciones) {
        this.nombre = nombre;
        this.capacidad = capacidad;
        this.secciones = secciones;
        this.juegos = [];
    }

    info() {
        return `Casino ${this.nombre}`;
    }

    agregarJuego(juego) {
        this.juegos.push(juego);
    }

    agregarJuegos(juegos) {
        this.juegos.push(...juegos);
    }

    usarCamara(camara, objetivo) {
        console.log(camara.usarCamara());
        console.log(camara.observarSeccion(objetivo));
    }
}

export default Casino;