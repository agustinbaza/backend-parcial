const express = require('express');
const router = express.Router();
const controllerPelicula = require('../controllers/controllerPelicula');

// Obtener todas las películas
router.get('/', controllerPelicula.getPeliculas);

// Obtener una película por ID
router.get('/:id', controllerPelicula.getPeliculaById);

// Crear una nueva película
router.post('/', controllerPelicula.createPelicula);

// Actualizar una película
router.put('/:id', controllerPelicula.updatePelicula);

// Eliminar una película
router.delete('/:id', controllerPelicula.deletePelicula);

module.exports = router;