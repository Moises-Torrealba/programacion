export default class Cl_mGrupo {
    constructor() {
        this.gMayor = "";
        this.mayor = 0;
    }
    procesarDato(dato) {
        if (dato.promedio() > this.mayor) {
            this.mayor = dato.promedio();
            this.gMayor = dato.cod;
        }
    }
    promedioMayor() {
        return this.gMayor;
    }
}
