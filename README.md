# Bookstore - Gerenciador de Livros

Aplicação web interativa para listagem e gerenciamento de livros (CRUD completo), desenvolvida em React 19, TypeScript e estilizada com Styled-Components baseada em um sistema de design moderno (*universalComponents*).

Projeto desenvolvido como parte do curso da EBAC (Escola Britânica de Artes Criativas e Tecnologia).

- Listagem de Livros: Visualização responsiva em grid com cards personalizados.
- Cadastro de Livros: Formulário para adicionar novos títulos, autores e status de disponibilidade.
- Edição em Linha: Edição de título, autor e alternância rápida de status direto no próprio card.
- Exclusão de Livros: Remoção do livro com sincronização com a API.
- Design System com Styled-Components: Uso de CSS moderno com container queries, temas, transições e variáveis CSS.


## Tecnologias Utilizadas

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Styled-Components 6](https://styled-components.com/)
- [MockAPI](https://mockapi.io/) (para persistência de dados via REST API)


## Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- Gerenciador de pacotes `npm` (ou `yarn` / `pnpm`)



## Configuração da API (MockAPI)

Este projeto consome uma API REST hospedada no [MockAPI](https://mockapi.io/). Para rodar o projeto com a sua própria base de testes:

1. Acesse [mockapi.io](https://mockapi.io/), faça login e crie um novo projeto (com o prefixo `/api`, por exemplo).
2. Dentro do projeto, clique em New Resource e crie um recurso chamado `books`.
3. Configure o Schema com os seguintes campos (compatíveis com `src/types/book.ts`):
   - `_id`: tipo `Object ID` (renomeie o campo padrão `id` do MockAPI para `_id`)
   - `title`: tipo `String`
   - `author`: tipo `String`
   - `status`: tipo `Boolean`
4. Salve o recurso e copie o endpoint gerado (ex.: `https://<seu-projeto>.mockapi.io/api/books`).
5. Crie um arquivo `.env` na raiz do projeto (baseado no `.env.example`) e cole a URL:
   ```env
   VITE_API_URL=https://<seu-projeto>.mockapi.io/api/books
   ```

### Operações utilizadas pela aplicação
- `GET /books` — lista todos os livros cadastrados
- `POST /books` — cadastra um novo livro
- `PUT /books/:_id` — atualiza título, autor ou status de um livro
- `DELETE /books/:_id` — remove um livro


## Instalação e Execução

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Configure a URL da sua API no arquivo `.env` conforme a seção acima.

3. Execute o projeto em modo de desenvolvimento:
   ```bash
   npm run dev
   ```

Desenvolvido por Gabriel Reis — Exercício EBAC.
