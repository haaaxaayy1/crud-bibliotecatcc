//Criação do servidor e configuração das rotas para cadastro de livros. O servidor utiliza o Express para lidar com as 
//requisições HTTP e o Body-Parser para processar os dados enviados no corpo das requisições. A rota POST "/livros" 
//recebe os dados do livro (título, autor, ano e categoria) e os insere na tabela "livros" do banco de dados MySQL. 
//O servidor é configurado para rodar na porta 3000# 

const express = require("express")
const bodyParser = require("body-parser")
const db = require("./db")

const app = express()
app.use(express.static("public-cadastropag"))

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))

app.get("/", (req,res)=>{
 res.send("Sistema Biblioteca rodando")
})

app.post("/livros",(req,res)=>{

 const {titulo,autor,ano,categoria} = req.body

 const sql = "INSERT INTO livros (titulo,autor,ano,categoria) VALUES (?,?,?,?)"

 db.query(sql,[titulo,autor,ano,categoria],(err,result)=>{
  if(err) throw err

  res.send("Livro cadastrado")
 })

})

app.listen(3000,()=>{
 console.log("Servidor rodando na porta 3000")
})


//Backend - Rota de loguin e cadastro de usuário#

app.post("/login", (req, res) => {

 const { email, senha } = req.body

 const sql = "SELECT * FROM usuarios WHERE email = ? AND senha = ?"

 db.query(sql, [email, senha], (err, result) => {

  if(err){
   res.send("Erro no servidor")
   return
  }

  if(result.length > 0){
   res.send("Login realizado com sucesso")
  } else {
   res.send("Email ou senha inválidos")
  }

 })

})
