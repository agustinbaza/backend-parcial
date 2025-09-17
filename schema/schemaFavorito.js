const favoritoSchema = {
  usuarioId: 'number',
  peliculas: [
    {
      peliculaId: 'number',
      fechaAgregado: 'string'
    }
  ]
};

module.exports = { favoritoSchema };