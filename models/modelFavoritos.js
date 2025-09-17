const fs = require('fs');
const path = require('path');

const FAVORITOS_PATH = path.join(__dirname, '../data/dataFavoritos.json');

// Leer todos los favoritos
function getAllFavoritos() {
  const data = fs.readFileSync(FAVORITOS_PATH, 'utf8');
  return JSON.parse(data);
}

// Guardar todos los favoritos
function saveFavoritos(favoritos) {
  fs.writeFileSync(FAVORITOS_PATH, JSON.stringify(favoritos, null, 2));
}

// Obtener favoritos de un usuario
function getFavoritosByUsuarioId(usuarioId) {
  const favoritos = getAllFavoritos();
  return favoritos.find(f => f.usuarioId === usuarioId);
}

// Agregar una película a los favoritos de un usuario
function addFavorito(usuarioId, peliculaId, fechaAgregado) {
  const favoritos = getAllFavoritos();
  let usuarioFavoritos = favoritos.find(f => f.usuarioId === usuarioId);

  if (!usuarioFavoritos) {
    usuarioFavoritos = { usuarioId, peliculas: [] };
    favoritos.push(usuarioFavoritos);
  }

  // Evitar duplicados
  if (!usuarioFavoritos.peliculas.some(p => p.peliculaId === peliculaId)) {
    usuarioFavoritos.peliculas.push({ peliculaId, fechaAgregado });
    saveFavoritos(favoritos);
    return true;
  }
  return false;
}

// Eliminar una película de los favoritos de un usuario
function removeFavorito(usuarioId, peliculaId) {
  const favoritos = getAllFavoritos();
  const usuarioFavoritos = favoritos.find(f => f.usuarioId === usuarioId);

  if (usuarioFavoritos) {
    usuarioFavoritos.peliculas = usuarioFavoritos.peliculas.filter(p => p.peliculaId !== peliculaId);
    saveFavoritos(favoritos);
    return true;
  }
  return false;
}

module.exports = {
  getAllFavoritos,
  getFavoritosByUsuarioId,
  addFavorito,
  removeFavorito
};