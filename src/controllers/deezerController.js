function buscar(req, res) {

    // aqui acontece de fato a requisição a API da Deezer para buscar músicas
    // o mesmo fetch que está aqui, também está lá na tela_playlist, para requisitar a API de busca :)

    var busca = req.query.q // a nossa busca é capturada por essa variável, que é a requisição
                            // da nossa busca

    fetch("https://api.deezer.com/search/track?limit=20&q=" + encodeURIComponent(busca))
    // aqui acontece a requisição para fora, para o endpoint de busca da Deezer,
    // acontece a concatenação do endpoint, junto com a busca do usuário

    .then(function (resposta) {

        return resposta.json();
        // quando o promise chega, a respota da deezer é capturada, e convertida
        // em um json para ser usado em javascript no then abaixo
    })

    .then(function (dados) {

        var lista = []
        
        console.log(dados)


        // o objeto ganha o nome de dados aqui embaixo, e é percorrido por esse laço for
        // dentro do objeto resposta "dados "da deezer, existe essa chave chamada data, que é
        // percorrida pelo index_contador do for. O for faz push nas informações necessárias de
        // dentro do objeto da deezer
        for (i = 0; i < dados.data.length; i++) {

            lista.push({ 

                id_musica: dados.data[i].id,
                titulo: dados.data[i].title,
                id_artista: dados.data[i].artist.id,
                artista: dados.data[i].artist.name,
                foto_artista: dados.data[i].artist.picture_xl,
                capa: dados.data[i].album.cover_medium

             });

        }

        res.json(lista)
        // e então, pega a lista criada e populada, transforma num json novamente, e manda para 
        // tela_playlist.html de volta

    })

    .catch(function (erro) {

        console.log(erro);
        res.status(500).send("Deu erro");

    });

    

}

module.exports = {

    buscar

}
