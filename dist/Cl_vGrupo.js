import Cl_vDato from "./Cl_vDato.js";
import Cl_mDato from "./Cl_mDato.js";
export default class Cl_vGrupo {
    constructor() {
        this._controlador = null;
        this.mDato = null;
        this.salida = document.getElementById("mainForm_salida");
        this.vDato = new Cl_vDato();
    }
    set controlador(controlador) {
        this._controlador = controlador;
        this.vDato.controlador = controlador;
    }
    get controlador() {
        return this._controlador;
    }
    procesarDato() {
        this.mDato = new Cl_mDato({
            cod: this.vDato.cod,
            d1: this.vDato.d1,
            d2: this.vDato.d2,
        });
        return this.mDato;
    }
    reportarDato({ promedio = 0, promedioMayor = "", }) {
        if (!this.mDato)
            throw new Error("Dato no encontrado");
        this.salida.innerHTML += `<br><br>
    El grupo ${this.mDato.cod} tiene un promedio de ${promedio} <br>
    El grupo con mayor promedio es ${promedioMayor}`;
    }
}
