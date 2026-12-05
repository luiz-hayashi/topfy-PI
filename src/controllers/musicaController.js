// a rota só recebe a requisição, o controller trata a os dados recebidos, e o model salva no banco de dados (SQL)

var musicaModel = require("../models/musicaModel")

// aqui faz a tratativa de dados a serem recebidos pela requisicao (req.body), e valida se tem algo em branco

function cadastrar(req, res) {

    var { titulo, artista, genero, id_musica, id_artista, capa, foto_artista} = req.body;

    if (!titulo || !artista || !genero || !id_musica || !id_artista || !capa || !foto_artista) {

        res.status(400).send("Todos os campos são obrigatórios");

        return;

    }

    // se não tiver nada em branco, ele faz o cadastro dos dados que recebeu, e devolve o insert ID gerado pelo SQL
    // ou o erro se tiver dado errado ne

    musicaModel.cadastrar(titulo, artista, genero, id_musica, id_artista, capa, foto_artista)
    
    .then(function (resultado) {
        // se der certo, trás a mensagem de sucesso
        res.json({ id: resultado.insertId, sucesso: true});

    })

    .catch(function (erro){

        res.status(500).json(erro.sqlMessage);

    })

}

// aqui ele pega a fk do usuario e da musica, chama a model

function associar(req, res) {

    var {fk_usuario, fk_musica} = req.body;

    musicaModel.associarUsuario(fk_usuario, fk_musica)
    .then(function () {

        res.json({sucesso: true});

    })

    // e se der erro ele mostra também

    .catch(function (erro) {

        res.status(500).json(erro.sqlMessage);

    })


}

// aqui ele faz o controle da listagem de músicas de acordo com o idusuario que está logado.

function listar(req, res) {

    var idUsuario = req.params.idUsuario;

    musicaModel.listar(idUsuario)
    .then(function (resultado) {

        res.json(resultado);

    })
    .catch(function (erro) {

        res.status(500).json(erro.sqlMessage);

    })

}

// aqui a função remover faz a tratativa da solicitação de remoção da música, e verifica se é possível por meio
// da condicional abaixo

function remover(req, res) {

    var idUsuario = req.params.idUsuario
    var idMusica = req.params.idMusica

    if (isNaN(idUsuario) || isNaN(idMusica)) {

        res.status(400).send('Os IDs são inválidos')
        
        return

    }

    musicaModel.removerAssociacao(idUsuario, idMusica)
    
    .then(function () {

        return musicaModel.removerMusica(idMusica)

    })

    .then(function () {

        res.json({sucesso: true})

    })

    .catch(function (erro){

        res.status(500).json(erro.sqlMessage)

    }) 


} 

// aqui acontece a verificação, e a função de atualizar o gênero por meio do controllers
function atualizarGenero(req, res) {

    var idMusica = req.params.idMusica

    var genero = req.body.genero

    if (isNaN(idMusica) || !genero || !genero.trim())  {

        res.status(400).send("Dados inválidos");

        return;

    }

    musicaModel.atualizarGenero(idMusica, genero.trim())

        .then(function () {

            res.json({sucesso:true})

            // se a execução do model funcionar, ele retorna com esse sucesso:true, e com essa 
            // resposta, o novo gênero passa a ser exibido na página, quando devolvido para a página

        })

    .catch(function (erro) {

        res.status(500).json(erro.sqlMessage)

    })

}

// função da rota de musica/dashboard
function dashboard(req, res) {

    var idUsuario = Number(req.params.idUsuario);

    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {

        return res.status(400).json({ erro: "ID de usuário inválido" });

    }

    // Promisse all faz com que todas as promises que tem a ver com dashboard, sejam cumpridas
    // com uma só, que é o caso da dashboard. é uma função asincrona 
    Promise.all([

        musicaModel.contarGeneros(idUsuario),
        musicaModel.contarArtistas(idUsuario),
        musicaModel.contarResumo(idUsuario)

    ])
        .then(function (resultados) {

            res.json({

                generos: resultados[0],
                artistas: resultados[1],
                resumo: resultados[2][0]
                // se a promise for bem sucedida, deve retornar este json para a página de dashboard

            });

        })

        .catch(function (erro) {

            res.status(500).json({ erro: erro.sqlMessage || "Erro ao carregar dashboard" });

        });

}

module.exports = {

    cadastrar,
    associar,
    listar,
    remover,
    atualizarGenero,
    dashboard

}

// depois, fui e criei musica.js, em routes, para criar a rota. 
