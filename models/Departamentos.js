
// Modelo de Habitacion
// Este archivo define la clase Habitacion, que representa una habitación en el sistema de gestión hotelera. La clase tiene un constructor que recibe los atributos de la habitación, como el número, tipo, precio y disponibilidad. Además, se exporta la clase para que pueda ser utilizada en otros archivos del proyecto, como en el controlador de habitaciones para crear nuevas instancias de habitaciones y realizar operaciones relacionadas con ellas.
class departamentos {
    constructor(nombre,empleados=[]) {
        this.nombre = nombre;
        this.empleados = empleados;
    }
}

module.exports = departamentos;