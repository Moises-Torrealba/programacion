/* Sean los siguientes grupos de datos: (cod, d1 y d2), (A, 10, 5), (B, 4, 8), (C, 2, 6), (D, 3, 9), 
(E, 1, 5). Para cada grupo, el d3 es el promedio de los otros datos. Se desea conocer el 
promedio de cada grupo de datos, y cual grupo tiene el mayor promedio. 
Para este caso, la salida debe ser así:*
El grupo A tiene un promedio de 7.50 
El grupo B tiene un promedio de 6.00 
El grupo C tiene un promedio de 4.00 
El grupo D tiene un promedio de 6.00 
El grupo E tiene un promedio de 3.00 */

import Cl_mGrupo from "./Cl_mGrupo.js";
import Cl_vGrupo from "./Cl_vGrupo.js";
import Cl_Controlador from "./Cl_Controlador.js";

export default class principal {
    constructor() {
        let vista = new Cl_vGrupo();
        let modelo = new Cl_mGrupo();
        let controlador = new Cl_Controlador(modelo, vista);
        vista.controlador = controlador;
    }
}