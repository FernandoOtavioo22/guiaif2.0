const locais = require("../data/locais");

// GET — listar todos
exports.listarLocais = (req, res) => {
  res.json(locais);
};

// PATCH — alterar status
exports.atualizarStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const local = locais.find(l => l.id == id);

  if (!local) {
    return res.status(404).json({ error: "Local não encontrado" });
  }

  local.status = status;
  res.json({ message: "Status atualizado", local });
};
