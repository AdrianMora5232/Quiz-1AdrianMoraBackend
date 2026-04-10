

const conexion = require('../config/db');
import { Empleado } from '../models/Empleado.js';

// Metodo para Agregar un nuevoEmpleado
exports.agregarEmpleado = (req, res) => {
const { nombre, puesto } = req.body;
const nuevoEmpleado = new Empleado(nombre,puesto);

const sql = "INSERT INTO empleados (nombre, puesto) VALUES (?, ?)";

conexion.query(sql, 
    [nuevoEmpleado.nombre, 
    nuevoEmpleado.puesto],
    (err,result)=> { if (err) {
        console.log(err);
        return res.status(500).json({ error: 'Error al crear el empleado' });
    }
    res.status(201).json({ message: 'Empleado creado exitosamente', empleadoId: result.insertId });

    });
}

//Metodo para mostrar a los empleados existentes.

exports.mostrarEmpleados = (req, res) => {
    conexion.query('SELECT * FROM empleados', (error, results) => {
      if (error) {
        console.error('Error al obtener los empleados:', error);
         return res.status(500).json({ error: 'Error al obtener los empleados' });
      } 
       {
        res.json(results);
      }
    });
  };

  //Metodo para eliminar a los empleados ya exitentes.

exports.ElimarEmpleado = (req, res) => {
    const empleadoId = req.params.id;

    conexion.query('DELETE FROM empleados WHERE id = ?', [empleadoId], (error, results) => {
      if (error) {
        console.error('Error al eliminar el empleado,', error);
        return res.status(500).json({ error: 'Error al eliminar el empleado' });
      }
      if
      (results.affectedRows === 0){
        return res.status(404).json({ error: 'Empleado no encontrado' });
      }
      res.json({ message: 'Empleado eliminado exitosamente' });
    });
  };

  //Metodo para actualizar a los empleados ya existentes.

  exports.actualizarEmpleado = (req, res) => {
    const empleadoId = req.params.id;
    const { nombre, puesto } = req.body;

    conexion.query(
      'UPDATE empleados SET nombre = ?, puesto = ? WHERE id = ?',
      [nombre, puesto, empleadoId],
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