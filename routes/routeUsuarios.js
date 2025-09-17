const express = require('express');
const router = express.Router();
const controllerUsuario = require('../controllers/controllerUsuario');

// Obtener todos los usuarios
router.get('/', controllerUsuario.getUsuarios);

// Obtener un usuario por ID
router.get('/:id', controllerUsuario.getUsuarioById);

// Crear un nuevo usuario
router.post('/', controllerUsuario.createUsuario);

// Actualizar un usuario
router.put('/:id', controllerUsuario.updateUsuario);

// Eliminar un usuario
router.delete('/:id', controllerUsuario.deleteUsuario);

// Ruta para login
router.post('/login', controllerUsuario.login);

module.exports = router;