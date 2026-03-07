# Scheduler App

Aplicação full stack para gerenciamento de agendamentos.

O sistema permite cadastrar, visualizar e excluir agendamentos através de uma interface web integrada a uma API REST.

## Tecnologias

Frontend
React
Axios

Backend
Java
Spring Boot
Spring Data JPA

Banco de dados
H2 Database

## Funcionalidades

- Cadastro de agendamentos
- Listagem de agendamentos
- Exclusão de agendamentos
- Integração entre frontend e API REST

## Estrutura do projeto

scheduler-app
backend → API Spring Boot  
frontend → aplicação React

## Como executar

Backend

cd backend/scheduler  
.\mvnw.cmd spring-boot:run  

Frontend

cd frontend  
npm install  
npm start  

Frontend disponível em:  
http://localhost:3000

API disponível em:  
http://localhost:8080
