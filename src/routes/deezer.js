var express = require("express");
var router = express.Router();

var deezerController = require("../controllers/deezerController");

// aqui é a rota de busca para buscar músicas na API da deezer. 
// Essa rota leva a deezerController.js
router.get("/buscar", function (req, res) {
    deezerController.buscar(req, res);
})

module.exports = router;