# Skills AI

Aplicacao full-stack com:
- Frontend em Angular 16 + Tailwind CSS
- API em Node.js + Express
- Banco de dados MongoDB (Mongoose)

O fluxo principal da aplicacao:
1. Cadastrar usuario na tela `/register`
2. Redirecionar automaticamente para `/users`
3. Listar usuarios cadastrados
4. Editar e deletar usuarios na lista

## Tecnologias

- Angular `16.2.x`
- Tailwind CSS
- Express
- Mongoose
- MongoDB

## Requisitos

- Node.js 18+ (recomendado)
- npm
- MongoDB rodando localmente em `127.0.0.1:27017`

## Configuracao de ambiente

O backend usa as variaveis abaixo:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/skills-ai
PORT=3000
```

Ja existe um `.env` no projeto. Se necessario, use `.env.example` como base.

## Instalar dependencias

```bash
npm install
```

## Rodar o projeto

Use dois terminais.

Terminal 1 (API):

```bash
npm run server
```

Terminal 2 (Frontend):

```bash
npm start
```

Frontend esperado: `http://localhost:4200`

Se a porta `4200` estiver ocupada:

```bash
npm start -- --port 4201
```

## Scripts disponiveis

- `npm start`: sobe Angular dev server
- `npm run server`: sobe API Node/Express
- `npm run build`: build de producao Angular
- `npm run watch`: build Angular em watch mode
- `npm test`: testes unitarios Angular

## Rotas do frontend

- `/register`: formulario de cadastro (Reactive Forms)
- `/users`: lista de usuarios com botoes de editar e deletar

## Endpoints da API

- `GET /api/health`
- `GET /api/users`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

## Modelo de usuario

Campos salvos:
- `username` (obrigatorio, min 2, max 35, nao pode ser apenas numerico)
- `email` (obrigatorio)
- `password` (obrigatorio no cadastro)

## Como validar rapidamente

1. Abra `/register`
2. Cadastre um usuario valido
3. Verifique redirecionamento para `/users`
4. Clique em `Edit`, altere dados e `Save`
5. Clique em `Delete` para remover

## Troubleshooting

Erro: `Could not save user to MongoDB` ou `Backend/API is offline`
- Verifique se MongoDB esta rodando na porta `27017`
- Verifique se a API esta ativa com `npm run server`
- Teste saude: `http://localhost:3000/api/health`

Erro: `Port 4200 is already in use`
- Rode frontend em outra porta: `npm start -- --port 4201`

Erro de conexao Mongo: `ECONNREFUSED 127.0.0.1:27017`
- MongoDB nao esta ativo
- Inicie o servico MongoDB e rode a API novamente
