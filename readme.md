# Painel dos usuários

# Descrição
Este repositório contém a solução do **Parte 2 do desafio - Criar uma interface Frontend**.
O sistema consiste em uma aplicação que consome a API desenvolvido anteriormente, permitindo a realização de operações de CRUD (**Create**, **Read**, **Update** e **Delete**) para gerenciamento de usuários.

---

## Funcionalidades
- Listagem de usuários.
- Visualização detalhada de um usuário.
- Criação de novo usuário.
- Edição de usuário existente.
- Exclusão de usuários.

---

## Regras de validação feitas

- Todos os campos seguem o schema definido pela API.
- A idade **deve** estar entre entre 0 a 120.
- O estado (UF) **deve** corresponder a uma das 27 unidades federativas brasileiras.
- Mensagens de erro são exibidas de forma clara e objetiva.

---

## Experiência do usuário
- Feedback visual para operações de carregamento, sucesso e erro.
- Confirmação antes da exclusão dos usuários.
- Formulários estruturados e intuitivos.
- Dropdown contendo todas as UFs brasileiras no formulário de cadastro/edição.

---

## Tecnologias usadas
- **Frontend:** HTML, CSS e JavaScript puro
- **Estilização:** CSS puro
- **Integração com API:** Fetch API
- **Backend:** API REST desenvolvida na parte 1 do desafio, disponível em `http://localhost:3333`

---

## Como executar o projeto

### Pré-requisitos:
- Node.js instalado.
- API backend em execução

### Passo a passo
Clone o repositório:
```
git clone https://github.com/Vinicius-Ricardo67/api-usuarios-frontend.git
cd api-usuarios-frontend
```

2. Certifique-se de que a **API backend** está configurada (http://localhost:3333).

3. Abra o arquivo index.html diretamente no navegador.

4. A interface estará disponível no próprio navegdor, consumindo a API do backend.
