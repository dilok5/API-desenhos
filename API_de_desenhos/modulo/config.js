const MESSAGE = {
    ERROR_REQUIRED_FIELDS: { status: false, status_code: 400, message: 'Campos obrigatórios não foram preenchidos.' },
    ERROR_NOT_FOUND: { status: false, status_code: 404, message: 'Registro não encontrado.' },
    ERROR_INTERNAL_SERVER: { status: false, status_code: 500, message: 'Erro interno no servidor.' },
    SUCESS_CREATED_ITEM: { status: true, status_code: 201, message: 'Registro criado com sucesso.' },
    SUCESS_UPDATED_ITEM: { status: true, status_code: 200, message: 'Registro atualizado com sucesso.' },
    SUCESS_DELETED_ITEM: { status: true, status_code: 200, message: 'Registro excluído com sucesso.' }
}

module.exports = MESSAGE
