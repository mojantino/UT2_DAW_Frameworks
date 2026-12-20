// Importamos las librerías y la conexión a MongoDB
const express = require('express');
const cors = require('cors');
const conectarBD = require('./conexion');

// Creamos el servidor
const app = express();
const puerto = process.env.PORT;

// Permitimos la comunicación con Angular y el uso de JSON
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// Conectamos con MongoDB y arrancamos el servidor
async function iniciarServidor() {

    try {
        const db = await conectarBD();

        app.listen(puerto, () => {
            console.log('Servidor funcionando en el puerto ' + puerto);
        });

    } catch (error) {
        console.log('Error al conectar con MongoDB');
        console.log(error.message);
    }
}

iniciarServidor();
