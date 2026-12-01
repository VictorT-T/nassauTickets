// Rotas abertas: usadas pelo totem (cliente anônimo) e pelo painel de chamadas.
const express = require("express");
const rateLimit = require("express-rate-limit");
const asyncHandler = require("../utils/asyncHandler");
const senhas = require("../services/senhas");

const router = express.Router();

// Segurança: limita a emissão de senhas por IP, evitando que alguém encha a fila.
const limitarEmissao = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { erro: "Muitas senhas emitidas. Aguarde um instante." },
});

// POST /api/senhas   { tipo: "SP" | "SG" | "SE" }
router.post(
  "/senhas",
  limitarEmissao,
  asyncHandler(async (req, res) => {
    const senha = await senhas.emitir((req.body || {}).tipo);
    res.status(201).json(senha);
  })
);

// GET /api/painel  -> as 5 últimas senhas chamadas
router.get(
  "/painel",
  asyncHandler(async (req, res) => {
    res.json(await senhas.painel());
  })
);

module.exports = router;
