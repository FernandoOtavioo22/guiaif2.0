const historico = require("../data/historico");

exports.listarHistorico = (req, res) => {
  const { usuarioId } = req.params;
  const lista = historico.filter(h => h.usuarioId == usuarioId);
  res.json(lista);
};

exports.adicionarHistorico = (req, res) => {
  const { usuarioId, origem, localId } = req.body;

  if (!usuarioId || !origem || !localId) {
    return res.status(400).json({
      message: 'usuarioId, origem e localId são obrigatórios'
    });
  }

  const historico = require('../data/historico');

  historico.push({
    usuarioId,
    origem,
    localId,
    data: new Date()
  });

  res.status(201).json({ message: 'Histórico registrado' });
};


exports.limparHistorico = (req, res) => {
  const { usuarioId } = req.params;

  const historico = require('../data/historico');

  for (let i = historico.length - 1; i >= 0; i--) {
    if (historico[i].usuarioId == usuarioId) {
      historico.splice(i, 1);
    }
  }

  res.json({ message: 'Histórico limpo com sucesso' });
};
