class Empresas {
    constructor(nombre, departamento = []) {

        this.nombre = nombre;
        this.departamentos = departamento;
    }
}

module.exports = Empresas;