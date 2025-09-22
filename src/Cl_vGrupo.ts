import Cl_vDato from "./Cl_vDato";
import Cl_mDato from "./Cl_mDato";
import Cl_Controlador from "./Cl_Controlador.js";

export default class Cl_vGrupo{
    private _controlador: Cl_Controlador | null = null;
    private salida: HTMLElement; 
    private vDato: Cl_vDato; 
    private mDato: Cl_mDato | null = null;

    constructor(){
        this.salida = document.getElementById("salida") as HTMLElement;
        if (!this.salida) throw new Error("No se encontró el elemento de salida");
        this.vDato = new Cl_vDato(); 
    }
    set controlador(controlador: Cl_Controlador | null) { 
        this._controlador= controlador;
        this.vDato.controlador = controlador;
    }
    get controlador(): Cl_Controlador | null { 
        return this._controlador;
    }
    procesarDato(): Cl_mDato { 
        this.mDato = new Cl_mDato({
            cod: this.vDato.cod, d1: this.vDato.d1, d2: this.vDato.d2});  
        return this.mDato;
    }
    reportarDato({
        promedio = 0,
        promedioMayor = "",
    }): void {
        if (!this.mDato) throw new Error("No hay dato para reportar");
        this.salida.innerHTML += `<br><br> 
        El grupo ${this.mDato.cod} tiene un promedio de ${promedio}<br>
        El grupo con mayor promedio es ${promedioMayor}`

    }
}
