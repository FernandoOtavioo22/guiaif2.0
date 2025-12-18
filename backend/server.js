const express = require("express");
const cors = require("cors");

const locaisRoutes = require("./routes/locaisRoutes");
const favoritosRoutes = require("./routes/favoritosRoutes");
const historicoRoutes = require("./routes/historicoRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Rotas principais
app.use("/locais", locaisRoutes);
app.use("/favoritos", favoritosRoutes);
app.use("/historico", historicoRoutes);

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("API do TCC funcionando ✔️");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
