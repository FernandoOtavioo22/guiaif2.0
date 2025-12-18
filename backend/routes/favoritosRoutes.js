const express = require("express");
const router = express.Router();
const controller = require("../controllers/favoritosController");

router.get("/:usuarioId", controller.listarFavoritos);
router.post("/", controller.adicionarFavorito);
router.delete('/:usuarioId/:localId', controller.removerFavorito);

module.exports = router;
