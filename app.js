//servidor para la api de habitaciones, se importan las dependencias necesarias como express para crear el servidor, cors para manejar las solicitudes de origen cruzado y las rutas de habitaciones. Luego se configura el middleware para permitir solicitudes JSON y se define la ruta base para las habitaciones. Finalmente, se inicia el servidor en el puerto 3000 y se muestra un mensaje en la consola indicando que el servidor está corriendo.

const express = require("express");
const cors = require("cors");

const EmpleadosRutes = require("./routes/EmpleadosRutes");
const DepartamentoRutes = require("./routes/DepartamentosRutes");
const EmpresaRutes = require("./routes/EmpresaRutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/empleados", EmpleadosRutes);
app.use("/api/departamentos", DepartamentoRutes);
app.use("/api/empresa", EmpresaRutes)

const PORT = 3000;

app.listen(PORT, () => {
    console.log("Servidor corriendo en puerto " + PORT);
});