
const conexion = require('../config/db');
const departamentos = require('../models/Departamentos');


// Metodo para Agregar un nuevoDepartamento
exports.agregarDepartamento = (req, res) => {
    const { nombre } = req.body;
    const nuevoDepartamento = new departamentos(nombre,[]);

    const sql = "INSERT INTO departamentos (nombre,departamento) VALUES (?, ?)";
    conexion.query(sql,
        [nuevoDepartamento.nombre],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: 'Error al crear el departamento' });
            }
            res.status(201).json({ message: 'Departamento creado exitosamente', departamentoId: result.insertId });

        });
};

//MEtodo para mostrar los departamentos
exports.mostrarDepartamentos = (req, res) => {
    conexion.query('SELECT * FROM departamentos', (error, results) => {
        if (error) {
            console.error('Error al obtener los departamentos:', error);
            return res.status(500).json({ error: 'Error al obtener los departamentos' });
        }
        res.json(results);
    });
};

//Metodo para eliminar los departamentos

exports.eliminarDepartamento = (req, res) => {
    const departamentoId = req.params.id;

    conexion.query('DELETE FROM departamentos WHERE id = ?',[departamentoId], (error, results) => {
        if (error) {
            console.error('Error al eliminar el departamento', error);
            return res.status(500).json({ error: 'Error al eliminar el departamento' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ error: 'Departamento no encontrado' });
        }
        res.json({ message: 'Departamento eliminado exitosamente' });
    });
};

//Metodo para actualizar los departamentos

exports.actualizarDepartamento = (req, res) => {
    const departamentoId = req.params.id;
    const { nombre } = req.body;

    conexion.query(
        'UPDATE departamentos SET nombre = ? WHERE id = ?',
        [nombre, departamentoId],
        (error, results) => {
            if (error) {
                console.error('Error al actualizar el departamento:', error);
                return res.status(500).json({ error: 'Error al actualizar el departamento' });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Departamento no encontrado' });
            }
            res.json({ message: 'Departamento actualizado exitosamente' });
        }
    );
};
