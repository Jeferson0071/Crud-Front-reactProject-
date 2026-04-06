# CRUD Frontend

Interface web para gerenciamento de clientes, desenvolvida com React e Tailwind CSS.

## Tecnologias

- React
- Vite
- Tailwind CSS
- DaisyUI

## Instalação
```bash
npm install
```

## Configuração

Cria um arquivo `.env` na raiz do projeto:
```env
VITE_API_URL=http://localhost:3000
```

## Rodando o projeto
```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build
```

## Funcionalidades

- Listar clientes
- Buscar clientes por nome, email ou cargo
- Adicionar novo cliente
- Editar cliente existente
- Desativar cliente (soft delete)

## Estrutura de pastas
```
src/
 ├── components/
 │    ├── ModalForm.jsx
 │    ├── NavBar.jsx
 │    └── TableList.jsx
 ├── App.jsx
 ├── App.css
 └── main.jsx
```
