const PeliculaModel = require('../models/modelPeliculas');

// Obtener todas las películas
function getPeliculas(req, res) {
  try {
    const peliculas = PeliculaModel.getAllPeliculas();
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Obtener una película por ID
function getPeliculaById(req, res) {
  const id = parseInt(req.params.id);
  try {
    const pelicula = PeliculaModel.getPeliculaById(id);
    if (pelicula) {
      res.json(pelicula);
    } else {
      res.status(404).json({ message: 'Pelicula no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Crear una nueva película
function createPelicula(req, res) {
  try {
    const nuevaPelicula = req.body;
    // Validar que el id no exista
    const existe = PeliculaModel.getPeliculaById(nuevaPelicula.id);
    if (existe) {
      return res.status(400).json({ message: 'El id de la película ya existe' });
    }
    const peliculaCreada = PeliculaModel.addPelicula(nuevaPelicula);
    res.status(201).json(peliculaCreada);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Actualizar una película
function updatePelicula(req, res) {
  const id = parseInt(req.params.id);
  try {
    const peliculaActualizada = PeliculaModel.updatePelicula(id, req.body);
    if (peliculaActualizada) {
      res.json(peliculaActualizada);
    } else {
      res.status(404).json({ message: 'Pelicula no encontrada' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Eliminar una película
function deletePelicula(req, res) {
  const id = parseInt(req.params.id);
  try {
    const eliminada = PeliculaModel.deletePelicula(id);
    if (eliminada) {
      res.json({ message: 'Pelicula eliminada' });
    } else {
      res.status(404).json({ message: 'Pelicula no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getPeliculas,
  getPeliculaById,
  createPelicula,
  updatePelicula,
  deletePelicula
};