// Importa o DAO que vai se comunicar com o banco
const personagemDAO = require('../../model/DAO/personagemDAO.js')
const MESSAGE = require('../../modulo/config.js')

//Listar todos os personagens
const listarPersonagens = async function() {
    let personagemJSON = {}
    let result = await personagemDAO.selectAllPersonagem()

    if(result){
        personagemJSON.status = true
        personagemJSON.status_code = 200
        personagemJSON.personagens = result
        return personagemJSON
    } else {
        return MESSAGE.ERROR_NOT_FOUND  // 404
    }
}

// Buscar personagens por filtro
const buscarPersonagensPorFiltro = async (nome, apelido, especie, criador) => {
    let personagens = await personagemDAO.selectByFiltroPersonagem(nome, apelido, especie, criador)

    if (personagens) {
        return {
            status: true,
            status_code: 200,
            personagens: personagens
        }
    } else {
        return MESSAGE.ERROR_NOT_FOUND // 404
    }
}

//Buscar personagem pelo id
const buscarPersonagem = async function(id) {
    if(id == '' || id == null || id == undefined || isNaN(id)) {
        return MESSAGE.ERROR_REQUIRED_FIELDS  // 400
    } else {
        let personagemJSON = {}
        let result = await personagemDAO.selectByIdPersonagem(id)

        if(result){
            personagemJSON.status = true
            personagemJSON.status_code = 200
            personagemJSON.personagens = result
            return personagemJSON
        } else {
            return MESSAGE.ERROR_NOT_FOUND  // 404
        }
    }
}

//Inserir um personagem
const inserirPersonagem = async function(personagem) {
    // Validação básica dos campos obrigatórios
    if(
        !personagem.nome || !personagem.apelido || !personagem.biografia || !personagem.data_criacao ||
        !personagem.local_nascimento || !personagem.vestimenta || !personagem.foto_perfil ||
        !personagem.especie || !personagem.nome_criador
    ){
        return MESSAGE.ERROR_REQUIRED_FIELDS  // 400
    } else {
        let result = await personagemDAO.insertPersonagem(personagem)
        if(result)
            return MESSAGE.SUCESS_CREATED_ITEM // 201
        else
            return MESSAGE.ERROR_INTERNAL_SERVER // 500
    }
}

//Atualizar personagem
const atualizarPersonagem = async function(personagem, id) {

    console.log('Atualizar personagem:', personagem)

    if(
        id == '' || id == null || id == undefined || isNaN(id) ||
        !personagem.nome || !personagem.apelido || !personagem.biografia || !personagem.data_criacao.split('T')[0]  ||
        !personagem.local_nascimento || !personagem.vestimenta || !personagem.foto_perfil ||
        !personagem.especie || !personagem.nome_criador
    ){
        return MESSAGE.ERROR_REQUIRED_FIELDS  // 400
    } else {
        // Verifica se o personagem existe
        let dadosPersonagem = await personagemDAO.selectByIdPersonagem(id)
        if(dadosPersonagem){
            personagem.id = id
            let result = await personagemDAO.updatePersonagem(personagem)
            if(result)
                return MESSAGE.SUCESS_UPDATED_ITEM  // 200
            else
                return MESSAGE.ERROR_INTERNAL_SERVER // 500
        } else {
            return MESSAGE.ERROR_NOT_FOUND  // 404
        }
    }
}

//Deletar personagem
const excluirPersonagem = async function(id) {
    if(id == '' || id == null || id == undefined || isNaN(id)) {
        return MESSAGE.ERROR_REQUIRED_FIELDS  // 400
    } else {
        let result = await personagemDAO.deletePersonagem(id)
        if(result)
            return MESSAGE.SUCESS_DELETED_ITEM  // 200
        else
            return MESSAGE.ERROR_INTERNAL_SERVER // 500
    }
}

module.exports = {
    listarPersonagens,
    buscarPersonagem,
    inserirPersonagem,
    atualizarPersonagem,
    excluirPersonagem,
    buscarPersonagensPorFiltro
}
