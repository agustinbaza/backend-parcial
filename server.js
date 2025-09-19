const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

const peliculaRoutes = require('./routes/routePeliculas');
const usuarioRoutes = require('./routes/routeUsuarios');
const favoritoRoutes = require('./routes/routeFavoritos');

app.use('/api/peliculas', peliculaRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/favoritos', favoritoRoutes);

app.get('/', (req, res) => {
    res.send('Servidor Express funcionando');
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});