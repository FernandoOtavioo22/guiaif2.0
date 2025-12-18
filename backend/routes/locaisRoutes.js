const express = require("express");
const router = express.Router();
const controller = require("../controllers/locaisController");

router.get("/", controller.listarLocais);
router.patch("/:id/status", controller.atualizarStatus);

module.exports = router;
