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



## Instalação e Execução

1. Instale as dependências:


2. Configure a URL da sua API no arquivo `.env`:
   
   VITE_API_URL=https://sua-api.mockapi.io/api/books

Desenvolvido por Gabriel Reis — Exercício EBAC.
