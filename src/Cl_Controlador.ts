import Cl_mGrupo from "./Cl_mGrupo.js";
import Cl_vGrupo from "./Cl_vGrupo.js"

export default class Cl_Controlador{ 
    public modelo: Cl_mGrupo;
    public vista: Cl_vGrupo;
    constructor(
        modelo: Cl_mGrupo,
        vista: Cl_vGrupo, 
    ){
        this.modelo = modelo; 
        this.vista = vista; 
    }
    procesarDato(){
        this.modelo.procesarDato(this.vista.procesarDato());
        this.vista.reportarDato({
            promedio: this.vista.procesarDato().promedio(),
            promedioMayor: this.modelo.promedioMayor(),
        });
    }
}