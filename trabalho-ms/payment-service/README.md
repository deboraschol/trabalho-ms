# Aplicação de Pagamento – Sistemas Distribuídos

Este projeto foi desenvolvido como atividade da disciplina de Desenvolvimento de Sistemas Distribuídos, utilizando os conceitos de microsserviços e comunicação assíncrona.

## Arquitetura

O sistema é composto por dois microsserviços independentes:

- Serviço de Pagamento: responsável por receber e processar as transações
- Serviço de Notificação: responsável por notificar o usuário sobre o status do pagamento

A comunicação entre os serviços é realizada de forma assíncrona por meio do RabbitMQ.

## Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL
- RabbitMQ
- Docker e Docker Compose

## Estrutura do projeto