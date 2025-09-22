import Cl_mDato from "./Cl_mDato.js";
export default class Cl_mGrupo {
    private gMayor: string;
    private mayor: number;

    constructor(){
        this.gMayor = "";
        this.mayor = 0;
    }
    public procesarDato(dato: Cl_mDato): void {
        if (dato.promedio() > this.mayor) {
            this.mayor = dato.promedio();
            this.gMayor = dato.cod; 
        }
    }
    public promedioMayor(): string {
        return this.gMayor; 
    }

}