📚 Sistema CRUD de Biblioteca

👨‍💻 Autor
Felipe dos Anjos - Projeto desenvolvido para fins acadêmicos.

📖 Sobre o projeto

Este projeto consiste em um sistema web de cadastro de livros, desenvolvido como parte da Atividade Contínua 1 (AC1) da faculdade.

O objetivo do projeto é implementar a funcionalidade Create do padrão CRUD, permitindo o cadastro de livros em um banco de dados relacional.

O sistema possui integração completa entre Frontend, Backend e Banco de Dados.

🚀 Funcionalidades

🔐 Login de usuário

📚 Cadastro de livros

💾 Armazenamento em banco de dados

🔗 Integração entre interface web e backend

🧱 Arquitetura do sistema

O sistema foi desenvolvido utilizando arquitetura cliente-servidor.

Fluxo da aplicação:

Usuário → Frontend (HTML)
        ↓
Backend (Node.js / Express)
        ↓
Banco de Dados (MySQL)

🛠 Tecnologias utilizadas

Node.js

Express.js

MySQL

HTML

JavaScript

📂 Estrutura do projeto
biblioteca-crud
│
├── public
│   ├── login.html
│   └── cadastro.html
│
├── db.js
├── server.js
├── package.json
└── README.md

⚙️ Como executar o projeto
1️⃣ Clonar o repositório
git clone https://github.com/SEU_USUARIO/crud-bibliotecatcc.git

2️⃣ Instalar dependências
npm install

3️⃣ Configurar banco de dados

Criar banco no MySQL:

CREATE DATABASE biblioteca;

USE biblioteca;

CREATE TABLE usuarios (
 id INT AUTO_INCREMENT PRIMARY KEY,
 email VARCHAR(100),
 senha VARCHAR(100)
);

CREATE TABLE livros (
 id INT AUTO_INCREMENT PRIMARY KEY,
 titulo VARCHAR(200),
 autor VARCHAR(200),
 ano INT,
 categoria VARCHAR(100)
);

4️⃣ Executar servidor
node server.js


Servidor rodará em:

http://localhost:3000

👤 Login de teste

Para acessar o sistema:

Email: admin@email.com
Senha: 1234