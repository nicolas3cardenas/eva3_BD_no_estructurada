// Importación de dependencias para ejecutar nuestra app en backend
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = express();

app.use(cors());
app.use(express.json());

// Conexión a DB
mongoose.connect('mongodb://localhost:27017/IEI_N3_C3', {})
    .then(() => console.log('Conexión Exitosa!'))
    .catch((err) => console.log('No se ha podido establecer la conexión con el servidor ', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Puerto: ${PORT}`))

// Comuna y Pais se mantienen igual que en el proyecto base, se usan para los select del formulario
const comuna = new mongoose.Schema({
    codigo_comuna: String,
    nombre_comuna: String,
    codigo_postal: String,
    nombre_region: String
});
const Comuna = mongoose.model('Comuna', comuna, 'comunas');

const pais = new mongoose.Schema({
    nombre: String,
    iso2: String,
    iso3: String,
    codigoPais: String,
    nacionalidad: String
});
const Pais = mongoose.model('Pais', pais, 'paises');

// Subdocumento de dirección del usuario
const direccion = new mongoose.Schema({
    comuna: String,
    calle: String,
    numero: String,
    departamento: String
}, { _id: false });

// Esquema Usuario actualizado con los campos pedidos en la evaluación 3
const usuario = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    rut: {
        type: String,
        required: true,
        unique: true,
        // Formato esperado: 12345678-9 (RUT chileno con guión y dígito verificador)
        match: /^[0-9]{7,8}-[0-9kK]{1}$/
    },
    correo: {
        type: String,
        required: true,
        unique: true
    },
    telefono: {
        type: String
    },
    fechaNacimiento: {
        type: Date,
        required: true,
        validate: {
            validator: function (valor) {
                return valor instanceof Date && !isNaN(valor) && valor < new Date();
            },
            message: 'La fecha de nacimiento debe ser una fecha válida anterior a la fecha actual.'
        }
    },
    nacionalidad: {
        type: String,
        required: true
    },
    genero: {
        type: String,
        enum: ['M', 'F', 'O']
    },
    direccion: {
        type: direccion,
        required: true
    },
    contrasena: {
        type: String,
        required: true
    },
    fechaRegistro: {
        type: Date,
        default: Date.now
    },
    activo: {
        type: Boolean,
        default: true
    }
});
const Usuario = mongoose.model('Usuario', usuario, 'usuarios');

// Esquema Inmueble, relacionado 1:N con Usuario (un usuario puede tener varios inmuebles)
const inmueble = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    tipo: {
        type: String,
        required: true
    },
    direccion: {
        type: String,
        required: true
    },
    ciudad: {
        type: String,
        required: true
    },
    region: {
        type: String,
        required: true
    },
    metrosCuadrados: {
        type: Number,
        required: true
    },
    habitaciones: {
        type: Number,
        required: true
    },
    valor: {
        type: Number,
        required: true
    },
    estado: {
        type: String,
        enum: ['Disponible', 'Vendido', 'Arrendado'],
        default: 'Disponible'
    },
    uso: {
        type: String,
        enum: ['Residencial', 'Comercial'],
        default: 'Residencial'
    }
});
const Inmueble = mongoose.model('Inmueble', inmueble, 'inmuebles');

// ---------- Endpoints de Usuario ----------

app.post('/guardarUsuario', async (req, res) => {
    try {
        const { nombre, rut, correo, telefono, fechaNacimiento, nacionalidad, genero, contrasena, direccion } = req.body;
        const jsonDireccion = typeof direccion === 'string' ? JSON.parse(direccion) : direccion;

        const hashContrasena = await bcrypt.hash(contrasena, 10);

        const nuevoUsuario = new Usuario({
            nombre,
            rut,
            correo,
            telefono,
            fechaNacimiento,
            nacionalidad,
            genero,
            direccion: jsonDireccion,
            contrasena: hashContrasena
        });

        await nuevoUsuario.save();
        res.status(200).json({ message: 'Datos almacenados correctamente.' })
    } catch (err) {
        res.status(500).json({ message: 'No ha sido posible almacenar los datos: ', err })
    }
});

app.get('/listadoUsuarios', async (req, res) => {
    try {
        const usuarios = await Usuario.aggregate([{
            $lookup: {
                from: 'paises',
                localField: 'nacionalidad',
                foreignField: 'iso2',
                as: 'gentilicio'
            }
        }, {
            $unwind: {
                path: '$gentilicio',
                preserveNullAndEmptyArrays: true
            }
        }]);
        res.status(200).json(usuarios)
    } catch (err) {
        res.status(500).json({ message: 'No ha sido posible obtener los datos: ', err })
    }
});

app.get('/listadoPaises', async (req, res) => {
    try {
        const paises = await Pais.find();
        res.status(200).json(paises)
    } catch (err) {
        res.status(500).json({ message: 'No ha sido posible obtener los datos: ', err })
    }
});

app.get('/listadoComunas', async (req, res) => {
    try {
        const comunas = await Comuna.find();
        res.status(200).json(comunas)
    } catch (err) {
        res.status(500).json({ message: 'No ha sido posible obtener los datos: ', err })
    }
});

// ---------- Endpoints de Inmueble ----------

app.post('/guardarInmueble', async (req, res) => {
    try {
        const { usuario, tipo, direccion, ciudad, region, metrosCuadrados, habitaciones, valor, estado, uso } = req.body;

        const nuevoInmueble = new Inmueble({
            usuario,
            tipo,
            direccion,
            ciudad,
            region,
            metrosCuadrados,
            habitaciones,
            valor,
            estado,
            uso
        });

        await nuevoInmueble.save();
        res.status(200).json({ message: 'Inmueble almacenado correctamente.' })
    } catch (err) {
        res.status(500).json({ message: 'No ha sido posible almacenar el inmueble: ', err })
    }
});

app.get('/listadoInmuebles', async (req, res) => {
    try {
        // Agregación para traer los datos del usuario dueño del inmueble
        const inmuebles = await Inmueble.aggregate([{
            $lookup: {
                from: 'usuarios',
                localField: 'usuario',
                foreignField: '_id',
                as: 'datosUsuario'
            }
        }, {
            $unwind: {
                path: '$datosUsuario',
                preserveNullAndEmptyArrays: true
            }
        }]);
        res.status(200).json(inmuebles)
    } catch (err) {
        res.status(500).json({ message: 'No ha sido posible obtener los datos: ', err })
    }
});
