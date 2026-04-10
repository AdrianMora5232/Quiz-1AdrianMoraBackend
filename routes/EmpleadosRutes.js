const express = require('express');
const router = express.Router();

const empleadoController = require('../controllers/EmpleadoController');

router.push("/", empleadoController.agregarEmpleado);
router.get("/", empleadoController.mostrarEmpleados);
router.delete("/:id", empleadoController.ElimarEmpleado);
router.put("/:id", empleadoController.actualizarEmpleado);

module.exports = router;

