// Importamos MongoDB y cargamos las variables del archivo .env
const { MongoClient } = require('mongodb');
require('dotenv').config();

// Creamos el cliente con la dirección de MongoDB
const cliente = new MongoClient(process.env.MONGO_URI);

// Conectamos con nuestra base de datos
async function conectarBD() {

    await cliente.connect();

    console.log('Conexión con MongoDB realizada correctamente');

    return cliente.db(process.env.DB_NAME);
}

// Exportamos la función para usarla en el servidor
module.exports = conectarBD;
