export default class Cl_vDato {
    constructor() {
        this.controlador = null;
        this.inCod = document.getElementById("grupoForm_codigo");
        this.ind1 = document.getElementById("grupoForm_d1");
        this.ind2 = document.getElementById("grupoForm_d2");
        this.btProcesar = document.getElementById("mainForm_btProcesar");
        //validamos que los elementos existen
        if (!this.inCod || !this.ind1 || !this.ind2)
            throw new Error("Elementos no encontrados");
        this.btProcesar.onclick = () => {
            if (!this.controlador)
                throw new Error("Controlador no encontrado");
            this.controlador.procesarDato();
        };
    }
    get cod() {
        if (!this.inCod)
            throw new Error("Elemento no encontrado");
        return this.inCod.value;
    }
    get d1() {
        if (!this.ind1)
            throw new Error("Elemento no encontrado");
        return this.ind1.valueAsNumber;
    }
    get d2() {
        if (!this.ind2)
            throw new Error("Elemento no encontrado");
        return this.ind2.valueAsNumber;
    }
}
