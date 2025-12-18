const express = require("express");
const router = express.Router();
const controller = require("../controllers/historicoController");

router.get("/:usuarioId", controller.listarHistorico);
router.post("/", controller.adicionarHistorico);
router.delete('/:usuarioId', controller.limparHistorico);

module.exports = router;
