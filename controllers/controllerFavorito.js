const favoritoModel = require('../models/modelFavoritos');

// Obtener todos los favoritos
function getFavoritos(req, res) {
  const favoritos = favoritoModel.getAllFavoritos();
  res.json(favoritos);
}

// Obtener favoritos de un usuario
function getFavoritosUsuario(req, res) {
  const usuarioId = parseInt(req.params.usuarioId);
  const usuarioFavoritos = favoritoModel.getFavoritosByUsuarioId(usuarioId);
  if (usuarioFavoritos) {
    res.json(usuarioFavoritos);
  } else {
    res.status(404).json({ error: 'Usuario no tiene favoritos.' });
  }
}

// Agregar película a favoritos
function addFavorito(req, res) {
  const usuarioId = parseInt(req.body.usuarioId);
  const peliculaId = parseInt(req.body.peliculaId);
  const fechaAgregado = req.body.fechaAgregado || new Date().toISOString();

  const agregado = favoritoModel.addFavorito(usuarioId, peliculaId, fechaAgregado);
  if (agregado) {
    res.json({ mensaje: 'Película agregada a favoritos.' });
  } else {
    res.status(400).json({ error: 'La película ya está en favoritos.' });
  }
}

// Eliminar película de favoritos
function removeFavorito(req, res) {
  const usuarioId = parseInt(req.body.usuarioId);
  const peliculaId = parseInt(req.body.peliculaId);

  const eliminado = favoritoModel.removeFavorito(usuarioId, peliculaId);
  if (eliminado) {
    res.json({ mensaje: 'Película eliminada de favoritos.' });
  } else {
    res.status(404).json({ error: 'Favorito no encontrado.' });
  }
}

module.exports = {
  getFavoritos,
  getFavoritosUsuario,
  addFavorito,
  removeFavorito
};