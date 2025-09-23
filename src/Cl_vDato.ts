import Cl_Controlador from "./Cl_Controlador.js";
export default class Cl_vDato {
    public controlador: Cl_Controlador | null = null;
    private inCod: HTMLInputElement;
    private ind1: HTMLInputElement;
    private ind2: HTMLInputElement;
    public btProcesar: HTMLElement;

    constructor() {
        this.inCod = document.getElementById("grupoForm_codigo") as HTMLInputElement;

        this.ind1 = document.getElementById("grupoForm_d1") as HTMLInputElement;

        this.ind2 = document.getElementById("grupoForm_d2") as HTMLInputElement;

        this.btProcesar = document.getElementById("mainForm_btProcesar") as HTMLElement;

        //validamos que los elementos existen

        if(!this.inCod || !this.ind1 || !this.ind2) throw new Error("Elementos no encontrados");

    this.btProcesar.onclick = () => {
        if(!this.controlador) throw new Error("Controlador no encontrado");
        this.controlador.procesarDato();
    };
}

get cod(): string {
    if(!this.inCod) throw new Error("Elemento no encontrado");
    return this.inCod.value;
}

get d1(): number {
    if(!this.ind1) throw new Error("Elemento no encontrado");
    return this.ind1.valueAsNumber;
}

get d2(): number {
    if(!this.ind2) throw new Error("Elemento no encontrado");
    return this.ind2.valueAsNumber;
}
}