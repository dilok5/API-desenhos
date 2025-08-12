// Import da biblioteca Prisma Client
const { PrismaClient } = require('@prisma/client')

// Instância do Prisma para executar os scripts SQL
const prisma = new PrismaClient()

//Selecionar todos os personagens
const selectAllPersonagem = async function () {
    let sql = 'SELECT * FROM tbl_personagem ORDER BY id DESC'
    let result = await prisma.$queryRawUnsafe(sql)

    return result.length > 0 ? result : false
}

const selectByFiltroPersonagem = async (nome, apelido, especie, criador) => {
    let sql = 'SELECT * FROM tbl_personagem WHERE 1=1'

    if (nome) sql += ` AND nome LIKE '%${nome}%'`
    if (apelido) sql += ` AND apelido LIKE '%${apelido}%'`
    if (especie) sql += ` AND especie LIKE '%${especie}%'`
    if (criador) sql += ` AND nome_criador LIKE '%${criador}%'`

    let resultado = await prisma.$queryRawUnsafe(sql)

    if (resultado.length > 0)
        return resultado
    else
        return false
}

//Selecionar um personagem pelo ID
const selectByIdPersonagem = async function (id) {
    let sql = `SELECT * FROM tbl_personagem WHERE id = ${id}`
    let result = await prisma.$queryRawUnsafe(sql)

    return result.length > 0 ? result : false
}

//Inserir novo personagem
const insertPersonagem = async function (personagem) {
    let sql = `
        INSERT INTO tbl_personagem (
            nome,
            apelido,
            biografia,
            data_criacao,
            local_nascimento,
            vestimenta,
            foto_perfil,
            especie,
            nome_criador
        ) VALUES (
            '${personagem.nome}',
            '${personagem.apelido}',
            '${personagem.biografia}',
            '${personagem.data_criacao.split("T")[0]}',
            '${personagem.local_nascimento}',
            '${personagem.vestimenta}',
            '${personagem.foto_perfil}',
            '${personagem.especie}',
            '${personagem.nome_criador}'
        )
    `

    let result = await prisma.$executeRawUnsafe(sql)
    return result ? true : false
}

//Atualizar personagem
const updatePersonagem = async function (personagem) {
    let sql = `
        UPDATE tbl_personagem SET
            nome = '${personagem.nome}',
            apelido = '${personagem.apelido}',
            biografia = '${personagem.biografia}',
            data_criacao = '${personagem.data_criacao.split("T")[0]}',
            local_nascimento = '${personagem.local_nascimento}',
            vestimenta = '${personagem.vestimenta}',
            foto_perfil = '${personagem.foto_perfil}',
            especie = '${personagem.especie}',
            nome_criador = '${personagem.nome_criador}'
        WHERE id = ${personagem.id}
    `
    let result = await prisma.$executeRawUnsafe(sql)
    return result ? true : false
}

//Deletar personagem pelo ID
const deletePersonagem = async function (id) {
    let sql = `DELETE FROM tbl_personagem WHERE id = ${id}`
    let result = await prisma.$executeRawUnsafe(sql)

    return result ? true : false
}

module.exports = {
    selectAllPersonagem,
    selectByIdPersonagem,
    insertPersonagem,
    updatePersonagem,
    deletePersonagem,
    selectByFiltroPersonagem
}
