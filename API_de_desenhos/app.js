/***********************************************************************************************************************************
 * Objetivo: API para cadastrar e manipular personagens de desenho
 * Versão: 1.0
 ***********************************************************************************************************************************/

//Importar as bibliotecas para a criação da API
const express    = require('express')
const cors       = require('cors')
const bodyParser = require('body-parser')

//padroniza o tipo de dados do body para Json
const bodyParserJSON = bodyParser.json()

//Importa os controllers
const controllerPersonagem = require('./controller/Desenho/controllerPersonagem.js')

//Criando o objeto app a ser utilizado na API
const app = express()

app.use(bodyParser.json())


//Request  - chegada de dados na API
//Response - saídas de dados da API
app.use((request, response, next)=>{
    //Configurações de origem da requisição
    response.header('Access-Control-Allow-Origin', '*')
    //Configurações dos métodos de acesso da API
    response.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')

    app.use(cors())
    next()
})

//Endpoints:
//Retorna personagens
app.get('/v1/desenho/personagem', cors(), async function(request, response){
    let dadosPersonagem = await controllerPersonagem.listarPersonagens()

    response.status(dadosPersonagem.status_code)
    response.json(dadosPersonagem)
})

//Retorna personagens por dados 
app.get('/v1/desenho/filtro/personagem', cors(), async function(request, response){
    let nomePersonagem = request.query.nome
    let apelidoPersonagem = request.query.apelido
    let especiePersonagem  = request.query.especie
    let criadorPersonagem= request.query.criador

    let resultado = await controllerPersonagem.buscarPersonagensPorFiltro(nomePersonagem, apelidoPersonagem, especiePersonagem, criadorPersonagem)

    response.status(resultado.status_code)
    response.json(resultado)
})

//Retorna personagem por ID
app.get("/v1/desenho/personagem/:id", cors(), async function(request, response){
    let idPersonagem = request.params.id
    let dadosPersonagem = await controllerPersonagem.buscarPersonagens(idPersonagem)

    response.status(dadosPersonagem.status_code)
    response.json(dadosPersonagem)
})

//Inserir um personagem
app.post('/v1/desenho/personagem', cors(), bodyParserJSON, async function(request, response){
    let dadosBody = request.body

    let result = await controllerPersonagem.inserirPersonagem(dadosBody)

    response.status(result.status_code)
    response.json(result)
})


//Atualizar um personagem
app.put('/v1/desenho/personagem/:id', cors(), bodyParserJSON, async function(request, response){
    //recebe o Id do livro
    let idPersonagem = request.params.id
    //recebe os dados do body
    let dadosBody = request.body

    let result = await controllerPersonagem.atualizarPersonagem(dadosBody, idPersonagem)

    console.log('Recebido no PUT:', dadosBody)

    response.status(result.status_code)
    response.json(result)
})

//Deletar um personagem
app.delete('/v1/desenho/personagem/:id', cors(), bodyParserJSON, async function(request, response){
    let idPersonagem = request.params.id

    let result = await controllerPersonagem.excluirPersonagem(idPersonagem)

    response.status(result.status_code)
    response.json(result)
    
})


app.listen(8080, function(){
    console.log('servidor aguardando novas requisições ...')
})