<<<<<<< HEAD
const express = require("express");
const path = require("path");
const app = express();
const port = process.env.PORT || 8080;

// Servir el index.html
app.use(express.static(path.join(__dirname)));

// Ruta por defecto
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
=======
const express = require("express");
const path = require("path");
const app = express();
const port = process.env.PORT || 8080;

// Servir el index.html
app.use(express.static(path.join(__dirname)));

// Ruta por defecto
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
>>>>>>> 114bd25bddda7fffb4d482f3d9e6ce7e1be306d7
