var database = require("../database/config")


// aqui faz o insert de músicas quando o usuário clica nela no popup de sugestões
function cadastrar(titulo, artista, genero, id_musica, id_artista, capa, foto_artista) {

    console.log("salvei uma música ai")

    var instrucaoSql = 
    `
        INSERT INTO musica (titulo, artista, genero, id_musica, id_artista, capa, foto_artista) VALUES
        (?, ?, ?, ?, ?, ?, ?);
    `;

    var valores = [titulo, artista, genero, id_musica, id_artista, capa, foto_artista]

    return database.executar(instrucaoSql, valores);

}

// aqui eu faço a associação entre a música, e o usuário que a selecionou 
function associarUsuario(fk_usuario, fk_musica) {

    var instrucaoSql = 
    `
        INSERT INTO usuario_musica (fk_usuario, fk_musica) VALUES
        (?, ?);
    `;

    return database.executar(instrucaoSql, [fk_usuario, fk_musica]);
}


// aqui é onde acontece a intrução para o SQL fazer SELECT, para exibir as músicas que já existem na playlist 
// do usuário
function listar(idUsuario) {

    var instrucaoSql = 

    `
        SELECT musica.id, musica.id_musica, musica.titulo, musica.artista, musica.capa, musica.genero
        FROM usuario_musica
        JOIN musica ON musica.id = usuario_musica.fk_musica
        WHERE usuario_musica.fk_usuario = ?;
    `;

    return database.executar(instrucaoSql, [idUsuario]);

}

// aqui, caso o usuário opte por remover uma música da sua playlist, faz o delete da musica que está associada ao 
// ao seu perfil

function removerMusica(id) {

    var instrucaoSql = 

    `DELETE FROM musica WHERE id = ? AND NOT EXISTS (SELECT 1 FROM usuario_musica WHERE fk_musica = ?);`

    return database.executar(instrucaoSql, [id, id]);

}

// caso o usuário remova a música da playlist usando aquele "x", vai ser removido primeiro a associação do BD
// e logo depois a própria música do BD (caso exista a mesma música pra mais de um usuário, só vai ser removida
// a que possui o id em que foi inserida pelo usuário) 

function removerAssociacao(fk_usuario, fk_musica) {

    var instrucaoSql = 

    `DELETE FROM usuario_musica WHERE fk_usuario = ? AND fk_musica = ?;`

    return database.executar(instrucaoSql, [fk_usuario, fk_musica]);

}



// aqui, quando o usuário clica de novo no input de genero, e coloca outra coisa, realiza o update no bd

function atualizarGenero (idMusica, genero) {

    var instrucaoSql = 

    `UPDATE musica SET genero = ? WHERE id = ?;`

    return database.executar(instrucaoSql, [genero, idMusica])

}

// aqui é a consulta que gera o grafico pizza de generos

function contarGeneros(idUsuario) {

    var instrucaoSql = 

    `
        SELECT musica.genero, COUNT(*) AS total
        FROM usuario_musica
        JOIN musica ON musica.id = usuario_musica.fk_musica
        WHERE usuario_musica.fk_usuario = ?
        GROUP BY musica .genero
        ORDER BY total DESC;
    `;

    return database.executar(instrucaoSql, [idUsuario]);

}

// aqui é a consulta que gera a kpi de pódio dos artistas

function contarArtistas(idUsuario) {

    var instrucaoSql = 

    `
        SELECT
            musica.id_artista,
            musica.artista,
            musica.foto_artista,
            COUNT(*) AS total
        FROM usuario_musica
        JOIN musica ON musica.id = usuario_musica.fk_musica
        WHERE usuario_musica.fk_usuario = ?
        GROUP BY musica.id_artista, musica.artista, musica.foto_artista
        ORDER BY total DESC
        LIMIT 3;
    `;

    return database.executar(instrucaoSql, [idUsuario]);

}

// aqui é a consulta que gera o kpi de resumo da playlist, que soma as músicas, os artistas, e os generos distintos

function contarResumo(idUsuario) {

    var instrucaoSql = 

    `
        SELECT
            COUNT(*) AS total_musicas,
            COUNT(DISTINCT musica.id_artista) AS total_artistas,
            COUNT(DISTINCT musica.genero) AS total_generos
        FROM usuario_musica
        JOIN musica ON musica.id = usuario_musica.fk_musica
        WHERE usuario_musica.fk_usuario = ?;
    `;

    return database.executar(instrucaoSql, [idUsuario]);

}

module.exports = {

    associarUsuario,
    cadastrar,
    listar,
    removerAssociacao,
    removerMusica,
    atualizarGenero,
    contarGeneros,
    contarArtistas,
    contarResumo

};

// depois, fui e criei musicaController.js
