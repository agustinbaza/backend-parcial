const fs = require('fs');
const path = require('path');

const PELICULAS_PATH = path.join(__dirname, '../data/dataPeliculas.json');

// Leer todas las películas
function getAllPeliculas() {
  const data = fs.readFileSync(PELICULAS_PATH, 'utf8');
  return JSON.parse(data);
}

// Buscar película por ID
function getPeliculaById(id) {
  const peliculas = getAllPeliculas();
  return peliculas.find(p => p.id === id);
}

// Agregar una nueva película
function addPelicula(pelicula) {
  const peliculas = getAllPeliculas();
  peliculas.push(pelicula);
  fs.writeFileSync(PELICULAS_PATH, JSON.stringify(peliculas, null, 2));
  return pelicula;
}

// Actualizar una película existente
function updatePelicula(id, nuevosDatos) {
  const peliculas = getAllPeliculas();
  const index = peliculas.findIndex(p => p.id === id);
  if (index !== -1) {
    peliculas[index] = { ...peliculas[index], ...nuevosDatos };
    fs.writeFileSync(PELICULAS_PATH, JSON.stringify(peliculas, null, 2));
    return peliculas[index];
  }
  return null;
}

// Eliminar una película
function deletePelicula(id) {
  const peliculas = getAllPeliculas();
  const nuevasPeliculas = peliculas.filter(p => p.id !== id);
  fs.writeFileSync(PELICULAS_PATH, JSON.stringify(nuevasPeliculas, null, 2));
  return peliculas.length !== nuevasPeliculas.length;
}

module.exports = {
  getAllPeliculas,
  getPeliculaById,
  addPelicula,
  updatePelicula,
  deletePelicula
};