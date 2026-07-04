# CRUD de Usuarios

Aplicacao frontend desenvolvida com Angular para demonstrar a implementacao de um CRUD completo de usuarios, com interface em Angular Material e persistencia de dados no Firebase.

## Demo

- Aplicacao publicada: https://crud-users-malfi.web.app

## Funcionalidades

- Cadastro de usuarios
- Listagem de usuarios em tabela com paginacao e ordenacao
- Busca/filtro de usuarios
- Visualizacao detalhada em modal
- Edicao de usuarios
- Exclusao de usuarios
- Navegacao entre login, home e tela de CRUD

## Tecnologias

- Angular 17
- TypeScript
- Angular Material
- Bootstrap
- Firebase / Firestore
- SCSS

## Estrutura

- Tela de login
- Tela inicial
- Tela de CRUD com tabela e acoes
- Service para integracao com Firestore
- Componentes reutilizaveis de interface

## Como executar

### 1. Instalar dependencias

```bash
npm install
```

### 2. Rodar em desenvolvimento

```bash
npm start
```

Aplicacao disponivel em http://localhost:4200.

### 3. Gerar build

```bash
npm run build
```

## Deploy

### Publicar no Firebase Hosting

```bash
npm run build
firebase login
firebase deploy
```

O deploy utiliza o projeto padrao configurado em .firebaserc e publica os arquivos gerados em dist/crud-usuarios/browser.

## Configuracao

As configuracoes do Firebase estao nos arquivos de ambiente:

- src/environments/environment.ts
- src/environments/environment.development.ts

## Objetivo

Este projeto foi criado com foco em portfólio e demonstracao pratica de conhecimento em:

- componentizacao
- rotas
- formularios
- manipulacao de estado local
- consumo e persistencia de dados
- organizacao de aplicacao Angular

## Autor

Matheus Malfi Gonzaga
