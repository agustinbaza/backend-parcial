const UsuarioModel = require('../models/modelUsuarios');

// Obtener todos los usuarios
function getUsuarios(req, res) {
  try {
    const usuarios = UsuarioModel.getAllUsuarios();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Obtener un usuario por ID
function getUsuarioById(req, res) {
  const id = parseInt(req.params.id);
  try {
    const usuario = UsuarioModel.getUsuarioById(id);
    if (usuario) {
      res.json(usuario);
    } else {
      res.status(404).json({ message: 'Usuario no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Crear un nuevo usuario
function createUsuario(req, res) {
  try {
    const nuevoUsuario = req.body;
    // Validar que el id no exista
    const existe = UsuarioModel.getUsuarioById(nuevoUsuario.id);
    if (existe) {
      return res.status(400).json({ message: 'El id del usuario ya existe' });
    }
    const usuarioCreado = UsuarioModel.addUsuario(nuevoUsuario);
    res.status(201).json(usuarioCreado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Actualizar un usuario
function updateUsuario(req, res) {
  const id = parseInt(req.params.id);
  try {
    const usuarioActualizado = UsuarioModel.updateUsuario(id, req.body);
    if (usuarioActualizado) {
      res.json(usuarioActualizado);
    } else {
      res.status(404).json({ message: 'Usuario no encontrado' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Eliminar un usuario
function deleteUsuario(req, res) {
  const id = parseInt(req.params.id);
  try {
    const eliminado = UsuarioModel.deleteUsuario(id);
    if (eliminado) {
      res.json({ message: 'Usuario eliminado' });
    } else {
      res.status(404).json({ message: 'Usuario no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

function login(req, res) {
  const { usuario, password } = req.body;
  const usuariologing = UsuarioModel.loginUsuario(usuario, password);
  if (usuariologing) {
    res.json({ message: 'Login exitoso', usuario: usuariologing });
  } else {
    res.status(401).json({ message: 'Credenciales incorrectas' });
  }
}

module.exports = {
  getUsuarios,
  getUsuarioById,
  createUsuario,
  updateUsuario,
  deleteUsuario,
  login
};