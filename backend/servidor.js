// Importamos las librerías y la conexión a MongoDB
const express = require('express');
const cors = require('cors');
const conectarBD = require('./conexion');
const bcrypt = require('bcryptjs');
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
        // No permitimos nombres de usuario repetidos
      await db.collection('usuarios').createIndex(
          { usuario: 1 },
          { unique: true }
      );
      // Recibimos los datos del formulario de registro
      app.post('/registro', async (req, res) => {

          try {

              const usuario = req.body.usuario;
              const contrasena = req.body.contrasena;
              const equipo = req.body.equipo;

              // Comprobamos que no falten datos
              if (typeof usuario !== 'string' || usuario.trim() === '' ||
                  typeof contrasena !== 'string' || contrasena === '' ||
                  typeof equipo !== 'string' || equipo.trim() === '') {

                  return res.status(400).json({
                      mensaje: 'Todos los campos son obligatorios'
                  });
              }

              // Comprobamos la longitud de la contraseña
              if (contrasena.length < 8 || bcrypt.truncates(contrasena)) {
                  return res.status(400).json({
                      mensaje: 'La contraseña debe tener al menos 8 caracteres y no superar 72 bytes'
                  });
              }

              // Protegemos la contraseña antes de guardarla
              const contrasenaProtegida = await bcrypt.hash(contrasena, 10);

              // Preparamos los datos del nuevo usuario
              const nuevoUsuario = {
                  usuario: usuario.trim(),
                  contrasena: contrasenaProtegida,
                  equipo: equipo,
                  tipo: 'normal'
              };

              // Guardamos el usuario en MongoDB
              await db.collection('usuarios').insertOne(nuevoUsuario);

              res.status(201).json({
                  mensaje: 'Usuario registrado correctamente'
              });

          } catch (error) {

              // MongoDB avisa si el nombre ya está registrado
              if (error.code === 11000) {
                  return res.status(409).json({
                      mensaje: 'El nombre de usuario ya existe'
                  });
              }

              res.status(500).json({
                  mensaje: 'Error al registrar el usuario'
              });

          }

      });
      // Buscamos al usuario para iniciar sesión
      app.get('/login', async (req, res) => {

          const usuario = decodeURIComponent(req.get('usuario') || '');
          const contrasena = decodeURIComponent(req.get('contrasena') || '');

          // Buscamos al usuario en MongoDB
          const datos = await db.collection('usuarios').findOne({ usuario });

          // Comprobamos que exista y que la contraseña coincida
          if (!datos || !await bcrypt.compare(contrasena, datos.contrasena)) {
              return res.status(401).json({
                  mensaje: 'Usuario o contraseña incorrectos'
              });
          }

          // Devolvemos los datos necesarios
          res.set('Cache-Control', 'no-store');
          res.json({
              usuario: datos.usuario,
              tipo: datos.tipo,
              equipo: datos.equipo
          });

      });
        app.listen(puerto, () => {
            console.log('Servidor funcionando en el puerto ' + puerto);
        });

    } catch (error) {
        console.log('Error al conectar con MongoDB');
        console.log(error.message);
    }
}

iniciarServidor();
