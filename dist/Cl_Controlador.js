export default class Cl_Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarDato() {
        this.modelo.procesarDato(this.vista.procesarDato());
        this.vista.reportarDato({
            promedio: this.vista.procesarDato().promedio(),
            promedioMayor: this.modelo.promedioMayor(),
        });
    }
}
