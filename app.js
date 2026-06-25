import BlackJack from "./BlackJack.js";
import Ruleta from "./Ruleta.js";
import Tragamonedas from "./Tragamonedas.js";
import Camaras from "./Camaras.js";
import Casino from "./Casino.js";

const blackjack = new BlackJack("BlackJack VIP", "A", 5, 7, 500);

const ruleta = new Ruleta("Ruleta Europea", "B", 3, 10000);

const tragamonedas = new Tragamonedas("Slots Premium", "C", 20, 500000);

const casino = new Casino("Casino Central", 1000, 10);

casino.agregarJuego(blackjack);
casino.agregarJuego(ruleta);
casino.agregarJuego(tragamonedas);

const camara = new Camaras("Hikvision", "Seguridad");

casino.usarCamara(camara, "Seccion A");

console.log(casino.info());
console.log(blackjack.info());
console.log(ruleta.info());
console.log(tragamonedas.info());