const favoritos = require('../data/favoritos');

// LISTAR favoritos de um usuário
exports.listarFavoritos = (req, res) => {
  const { usuarioId } = req.params;

  const favoritosUsuario = favoritos.filter(
    fav => fav.usuarioId == usuarioId
  );

  res.json(favoritosUsuario);
};

// ADICIONAR favorito
exports.adicionarFavorito = (req, res) => {
  const { usuarioId, origem, localId } = req.body;

  if (!usuarioId || !origem || !localId) {
    return res.status(400).json({
      message: 'usuarioId, origem e localId são obrigatórios'
    });
  }

  const favoritos = require('../data/favoritos');

  const jaExiste = favoritos.find(
    f =>
      f.usuarioId == usuarioId &&
      f.origem === origem &&
      f.localId == localId
  );

  if (jaExiste) {
    return res.status(409).json({ message: 'Favorito já existe' });
  }

  favoritos.push({
    usuarioId,
    origem,
    localId
  });

  res.status(201).json({ message: 'Favorito adicionado' });
};

// REMOVER FAVORITO
exports.removerFavorito = (req, res) => {
  const { usuarioId, localId } = req.params;

  const index = favoritos.findIndex(
    f => f.usuarioId == usuarioId && f.localId == localId
  );

  if (index === -1) {
    return res.status(404).json({ erro: 'Favorito não encontrado' });
  }

  favoritos.splice(index, 1);
  res.json({ message: 'Favorito removido' });
};
