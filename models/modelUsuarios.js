const fs = require('fs');
const path = require('path');

const USUARIOS_PATH = path.join(__dirname, '../data/dataUsuarios.json');

// Leer todos los usuarios
function getAllUsuarios() {
  const data = fs.readFileSync(USUARIOS_PATH, 'utf8');
  return JSON.parse(data);
}

// Buscar usuario por ID
function getUsuarioById(id) {
  const usuarios = getAllUsuarios();
  return usuarios.find(u => u.id === id);
}

// Buscar usuario por email
function getUsuarioByEmail(email) {
  const usuarios = getAllUsuarios();
  return usuarios.find(u => u.email === email);
}

// Agregar un nuevo usuario
function addUsuario(usuario) {
  // Si tienes función de validación, úsala aquí
  // if (!validarUsuario(usuario)) return null;

  const usuarios = getAllUsuarios();
  usuarios.push(usuario);
  fs.writeFileSync(USUARIOS_PATH, JSON.stringify(usuarios, null, 2));
  return usuario;
}

// Actualizar usuario existente
function updateUsuario(id, nuevosDatos) {
  const usuarios = getAllUsuarios();
  const index = usuarios.findIndex(u => u.id === id);
  if (index !== -1) {
    usuarios[index] = { ...usuarios[index], ...nuevosDatos };
    fs.writeFileSync(USUARIOS_PATH, JSON.stringify(usuarios, null, 2));
    return usuarios[index];
  }
  return null;
}

// Eliminar usuario
function deleteUsuario(id) {
  const usuarios = getAllUsuarios();
  const nuevosUsuarios = usuarios.filter(u => u.id !== id);
  fs.writeFileSync(USUARIOS_PATH, JSON.stringify(nuevosUsuarios, null, 2));
  return usuarios.length !== nuevosUsuarios.length;
}

function loginUsuario(usuario, password) {
  const usuarios = getAllUsuarios();
  return usuarios.find(u => u.usuario === usuario && u.password === password) || null;
}

module.exports = {
  getAllUsuarios,
  getUsuarioById,
  getUsuarioByEmail,
  addUsuario,
  updateUsuario,
  deleteUsuario,
  loginUsuario
};