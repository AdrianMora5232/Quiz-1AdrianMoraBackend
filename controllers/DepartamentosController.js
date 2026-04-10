
import {departamentos} from "../models/Departamentos";
import { Empleado } from "../models/Empleado";

const conexion = require('../config/db');
const departamentos = require('../models/Departamentos');

//Metodo para agregar a un departamento un empleado

exports.agregarEmpleadoDepartamento = (req, res) => {
    const { nombre,empleados } = req.body;
    const nuevoEmpleado = new Empleado(nombre,empleados=[]);
    
const sql = "INSERT INTO empleados (nombre,empleados) VALUES (?, ?)";

conexion.query(sql, 
    [nuevoEmpleado.nombre, 
    nuevoEmpleado.empleados],
    (err, result)=> { if (err) {
        console.log(err);
        return res.status(500).json({ error: 'Error al crear el empleado' });
    }
    res.status(201).json({ message: 'Empleado creado exitosamente', empleadoId: result.insertId });
    });
};

//Metodo para mostrar a los empleados del departamento

exports.obtenerTodosLosEmpleados = (req, res) => {
conexion.query("SELECT * FROM empleados;", (error, results)=>{
if  (error) {
    console.log(error); 
    return res.status(500).json({ error: 'Error al obtener los empleados' });
}
res.json(results);

});
};

//Metodo para eliminar un empleado de un departamento en especifico

exports.EliminarEmpleadoDepartamento= (req, res) => {
    const {empleadoId} = req.body
    conexion.query('DELETE FROM empleados WHERE id = ?', [empleadoId], (error, results) => {
        if (error) {
        console.error('Error al eliminar el empleado,', error);
        return res.status(500).json({ error: 'Error al eliminar el empleado del Departamento' });
        }
        if
        (results.affectedRows === 0){
        return res.status(404).json({ error: 'Empleado no encontrado en el Departamento' });
        }
        res.json({ message: 'Empleado del Departamento eliminado exitosamente'});
        });
    };
    
    //Metodo para actualizar el dato en un empleado en el departamento

    exports.actualizarEmpleadoDepartamento = (req, res) => {
        const empleadoId = req.params.id;
        const { nombre,empleados } = req.body;

        conexion.query
        ('UPDATE empleados SET nombre = ?, empleados = ? WHERE id = ?',
        [nombre, empleados, empleadoId],
        (error, results) => {
        if (error) {
        console.error('Error al actualizar el empleado:', error);
        return res.status(500).json({ error: 'Error al actualizar el empleado' });
        }
        if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Empleado no encontrado' });
        }
        res.json({ message: 'Empleado actualizado exitosamente' });
        }
        );
    };
    


        