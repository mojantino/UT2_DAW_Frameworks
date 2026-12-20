// Importamos las librerías y la conexión a MongoDB
const express = require('express');
const cors = require('cors');
const conectarBD = require('./conexion');
const bcrypt = require('bcryptjs');
// Creamos el servidor
const app = express();
const puerto = process.env.PORT || 3000;
const path = require('path');
const web = path.join(__dirname, '../dist/liga-deportiva/browser');
const session = require('express-session');
const { ObjectId } = require('mongodb');
// Los horarios del instituto se guardan en hora peninsular.
process.env.TZ = 'Europe/Madrid';
// En Render, Angular y la API comparten el mismo dominio.
if (process.env.RENDER) app.set('trust proxy', 1);
else app.use(cors({
    origin: 'http://localhost:4200',
    credentials: true
}));

// Guardamos la sesión del usuario
app.use(session({
    secret: process.env.SESION,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', secure: !!process.env.RENDER }
}));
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
      // El desplegable usa los equipos que hay en la liga.
      app.get('/api/equipos', async (req, res) => {
          const nombres = await db.collection('equipos').distinct('nombre');
          res.json(nombres);
      });

      // Recibimos los datos del formulario de registro
      app.post('/api/registro', async (req, res) => {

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

              if (!await db.collection('equipos').findOne({ nombre: equipo })) {
                  return res.status(400).json({ mensaje: 'Selecciona un equipo de la liga' });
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
      app.get('/api/login', async (req, res) => {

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

          // Guardamos los datos del usuario que ha iniciado sesión
      req.session.usuario = {
          usuario: datos.usuario,
          tipo: datos.tipo,
          equipo: datos.equipo
      };

      // Enviamos los datos a Angular
      res.set('Cache-Control', 'no-store');
      res.json(req.session.usuario);

      });
      // Solo el administrador puede gestionar los partidos
        function comprobarAdmin(req, res, next) {

            if (!req.session.usuario || req.session.usuario.tipo !== 'admin') {
                return res.status(403).json({
                    mensaje: 'No tienes permiso para realizar esta acción'
                });
            }

            next();
        }

        const partidos = db.collection('partidos');

        // Usamos el nombre de la sesión para buscar los partidos del árbitro.
        app.get('/api/partidos/arbitro', async (req, res) => {
            const usuario = req.session.usuario;
            if (!usuario || usuario.tipo !== 'árbitro') {
                return res.status(403).json({ mensaje: 'Inicia sesión como árbitro para ver tus partidos.' });
            }

            const lista = await partidos.find({ arbitro: usuario.usuario })
                .project({ propuestaLocal: 0, propuestaVisitante: 0 }).sort({ fecha: 1 }).toArray();
            res.set('Cache-Control', 'no-store');
            res.json(lista);
        });

        // El equipo sale de la sesión, aunque se cambie la dirección del navegador.
        app.get('/api/partidos/usuario', async (req, res) => {
            const usuario = req.session.usuario;
            if (!usuario || usuario.tipo !== 'normal' || !usuario.equipo) {
                return res.status(403).json({ mensaje: 'Inicia sesión con una cuenta de jugador.' });
            }

            const equipo = usuario.equipo;
            const lista = await partidos.find({
                $or: [{ local: equipo }, { visitante: equipo }]
            }).project({ propuestaLocal: 0, propuestaVisitante: 0 }).sort({ fecha: 1 }).toArray();

            res.set('Cache-Control', 'no-store');
            res.json({ equipo, partidos: lista });
        });

        // Cada capitán ve su propuesta y los partidos de su equipo.
        app.get('/api/partidos/capitan', async (req, res) => {
            const usuario = req.session.usuario;
            if (!usuario || usuario.tipo !== 'capitán' || !usuario.equipo) {
                return res.status(403).json({ mensaje: 'Inicia sesión como capitán.' });
            }

            const equipo = usuario.equipo;
            const lista = await partidos.find({
                $or: [{ local: equipo }, { visitante: equipo }]
            }).sort({ fecha: 1 }).toArray();

            for (const p of lista) {
                p.miPropuesta = p.local === equipo ? p.propuestaLocal : p.propuestaVisitante;
                p.jugado = new Date(p.fecha) < new Date();
                delete p.propuestaLocal;
                delete p.propuestaVisitante;
            }
            res.set('Cache-Control', 'no-store');
            res.json({ equipo, partidos: lista });
        });

        app.post('/api/partidos/resultado', async (req, res) => {
            const usuario = req.session.usuario;
            if (!usuario || usuario.tipo !== 'capitán' || !usuario.equipo) {
                return res.status(403).json({ mensaje: 'Solo pueden enviar resultados los capitanes.' });
            }

            const { id, resultado } = req.body || {};
            if (!ObjectId.isValid(id) || typeof resultado !== 'string' || !/^\d{1,3}-\d{1,3}$/.test(resultado)) {
                return res.status(400).json({ mensaje: 'Escribe el marcador en formato 2-1.' });
            }

            const _id = new ObjectId(id);
            const partido = await partidos.findOne({ _id });
            if (!partido || (usuario.equipo !== partido.local && usuario.equipo !== partido.visitante)) {
                return res.status(403).json({ mensaje: 'Este partido no es de tu equipo.' });
            }
            if (!(new Date(partido.fecha) < new Date())) {
                return res.status(400).json({ mensaje: 'Todavía no ha pasado la fecha del partido.' });
            }

            // Cada equipo puede enviar el marcador una sola vez.
            const campo = usuario.equipo === partido.local ? 'propuestaLocal' : 'propuestaVisitante';
            const { local, visitante, fecha } = partido;
            const marcador = resultado.split('-').map(Number).join('-');
            const filtro = { _id, local, visitante, fecha, estado: 'Pendiente', [campo]: null };
            const actualizado = await partidos.findOneAndUpdate(
                filtro, { $set: { [campo]: marcador } }, { returnDocument: 'after' }
            );
            if (!actualizado) {
                return res.status(409).json({ mensaje: 'El partido ha cambiado o ya has enviado tu resultado.' });
            }

            // Esperamos al otro capitán antes de dar el resultado por válido.
            const { propuestaLocal, propuestaVisitante } = actualizado;
            if (!propuestaLocal || !propuestaVisitante) {
                return res.json({ mensaje: 'Resultado enviado. Falta el otro capitán.' });
            }

            const coinciden = propuestaLocal === propuestaVisitante;
            const estado = coinciden ? 'Finalizado' : 'En revisión';
            await partidos.updateOne(
                { _id, estado: 'Pendiente', propuestaLocal, propuestaVisitante },
                { $set: { estado, resultado: coinciden ? marcador : '' } }
            );
            res.json({ mensaje: coinciden ? 'Resultado confirmado.' : 'El administrador revisará el partido.' });
        });

        // Cargamos las listas del formulario y el calendario.
        app.get('/api/administrador', comprobarAdmin, async (req, res) => {
            const equipos = await db.collection('equipos').find().toArray();
            const arbitros = await db.collection('usuarios').distinct('usuario', { tipo: 'árbitro' });
            const calendario = await partidos.find().sort({ fecha: 1 }).toArray();

            res.json({ equipos, arbitros, partidos: calendario });
        });

        // El mismo formulario sirve para crear y editar.
        app.post('/api/partidos', comprobarAdmin, async (req, res) => {
            const { _id, deporte, local, visitante, arbitro, fecha, ubicacion, resultado = '' } = req.body || {};
            const campos = [deporte, local, visitante, arbitro, fecha, ubicacion];

            if (campos.some(campo => typeof campo !== 'string' || campo.trim() === '')) {
                return res.status(400).json({ mensaje: 'Completa los campos obligatorios' });
            }

            if (local === visitante) {
                return res.status(400).json({ mensaje: 'Selecciona dos equipos diferentes' });
            }

            // Comprobamos los equipos y el árbitro también en el servidor.
            const cantidad = await db.collection('equipos').countDocuments({
                deporte, nombre: { $in: [local, visitante] }
            });
            const juez = await db.collection('usuarios').findOne({ usuario: arbitro, tipo: 'árbitro' });

            if (cantidad !== 2 || !juez) {
                return res.status(400).json({ mensaje: 'Revisa los equipos y el árbitro' });
            }

            if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(fecha) || isNaN(Date.parse(fecha))) {
                return res.status(400).json({ mensaje: 'Revisa la fecha y la hora' });
            }

            if (typeof resultado !== 'string' || (resultado && !/^\d{1,3}-\d{1,3}$/.test(resultado))) {
                return res.status(400).json({ mensaje: 'Escribe el resultado con el formato 2-1' });
            }

            const partido = {
                deporte, local, visitante, arbitro, fecha,
                ubicacion: ubicacion.trim(),
                resultado,
                estado: resultado ? 'Finalizado' : 'Pendiente'
            };

            if (!_id) {
                await partidos.insertOne(partido);
                return res.status(201).json({ mensaje: 'Partido creado correctamente' });
            }

            // Al editar buscamos el partido por su identificador.
            if (!ObjectId.isValid(_id)) {
                return res.status(400).json({ mensaje: 'Identificador incorrecto' });
            }

            const anterior = await partidos.findOne({ _id: new ObjectId(_id) });
            if (!anterior) {
                return res.status(404).json({ mensaje: 'No se encontró el partido' });
            }

            // Cambiar la pista o el árbitro no borra los marcadores enviados.
            const mismoPartido = anterior.local === local && anterior.visitante === visitante &&
                anterior.fecha === fecha && anterior.deporte === deporte;
            if (mismoPartido && !resultado && !anterior.resultado) {
                delete partido.estado;
                delete partido.resultado;
            } else {
                partido.propuestaLocal = null;
                partido.propuestaVisitante = null;
            }
            const cambio = await partidos.updateOne({ _id: anterior._id }, { $set: partido });
            if (!cambio.matchedCount) {
                return res.status(404).json({ mensaje: 'No se encontró el partido' });
            }
            res.json({ mensaje: 'Partido modificado correctamente' });
        });

        // Al recargar una página, Angular vuelve a resolver su ruta.
        app.use('/api', (req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada' }));
        app.use(express.static(web));
        app.get('/{*ruta}', (req, res) => res.sendFile(path.join(web, 'index.html')));

        app.listen(puerto, '0.0.0.0', () => {
            console.log('Servidor funcionando en el puerto ' + puerto);
        });

    } catch (error) {
        console.log('Error al conectar con MongoDB');
        console.log(error.name, error.code);
        process.exitCode = 1;
    }
}

iniciarServidor();
