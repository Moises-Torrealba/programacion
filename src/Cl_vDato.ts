import Cl_controlador from "./Cl_Controlador.js";
export default class Cl_vDato {
    public controlador: Cl_controlador | null = null;
    private inCod: HTMLInputElement;
    private inD1: HTMLInputElement;
    private inD2: HTMLInputElement;
    public btProcesar: HTMLElement; 
    constructor() {
        this.inCod = document.getElementById("inCod") as HTMLInputElement;
        this.inD1 = document.getElementById("inD1") as HTMLInputElement;
        this.inD2 = document.getElementById("inD2") as HTMLInputElement;
        this.btProcesar = document.getElementById("btProcesar") as HTMLElement;

        if (!this.inCod || !this.inD1 || !this.inD2 || !this.btProcesar) 
            throw new Error("Elementos no encontrados");
        this.btProcesar.onclick = () => {
            if (!this.controlador) throw new Error("No hay controlador");
            this.controlador.procesarDato();} 
}
    get cod(): string {
        return this.inCod.value;
    }
    get d1(): number {
        return Number(this.inD1.value);
    }
    get d2(): number {
        return Number(this.inD2.value);
    }
    reporteDato({
        cod = "", 
        promedio = 0}): void {
            //if (!this.mDato) throw new Error("No hay controlador");
        }
}