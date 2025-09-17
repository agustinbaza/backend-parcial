const express = require('express');
const router = express.Router();
const favoritoController = require('../controllers/controllerFavorito');

// Obtener todos los favoritos
router.get('/', favoritoController.getFavoritos);

// Obtener favoritos de un usuario
router.get('/:usuarioId', favoritoController.getFavoritosUsuario);

// Agregar película a favoritos
router.post('/', favoritoController.addFavorito);

// Eliminar película de favoritos
router.delete('/', favoritoController.removeFavorito);

module.exports = router;