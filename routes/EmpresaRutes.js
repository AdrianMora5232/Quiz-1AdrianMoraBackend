const express = require('express');
const router = express.Router();

const empresaController = require('../controllers/EmpresaController');

router.post("/", empresaController.agregarDepartamento);
router.get("/", empresaController.mostrarDepartamentos);
router.delete("/:id", empresaController.eliminarDepartamento);
router.put("/:id", empresaController.actualizarDepartamento);

module.exports = router;