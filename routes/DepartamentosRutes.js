const express = require('express');
const router = express.Router();

const departamentoController = require('../controllers/DepartamentosController');

router.post("/", departamentoController.agregarEmpleadoDepartamento);
router.get("/", departamentoController.obtenerTodosLosEmpleados);
router.delete("/:id", departamentoController.EliminarEmpleadoDepartamento);
router.put("/:id", departamentoController.actualizarEmpleadoDepartamento);

module.exports = router;