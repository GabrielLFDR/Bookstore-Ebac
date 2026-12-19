import { BookList } from '../BookList';
import { BookForm } from '../Bookform';
import { MainContainer, Header, BrandTitle, Nav, NavList, NavLink } from '../../styles/universalComponents';
import { useEffect, useState } from 'react';
import type { RegisteredBook, Book } from '../../types/book';

const apiUrl = import.meta.env.VITE_API_URL;

export default function Home() {
  const [view, setView] = useState("books");
  const [books, setBooks] = useState<RegisteredBook[]>([]);
  async function buscarLivros() {
    try {
      await fetch(apiUrl).then(
        response => {
          if (!response.ok) {
            throw new Error("Erro de servidor ao buscar livros");
          }
          return response.json();
        }
      ).then(data => {
        setBooks(data);
      })

    }
    catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
        alert(error.message);
      }
      else {
        console.error(error);
        alert("Erro inesperado ao carregar livros");
      }
    }
  }
  useEffect(() => {

    buscarLivros();
  }, []);

  async function salvar(book: Book): Promise<boolean> {
    try {
      await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(book),
      }).then(response => {
        if (!response.ok) {
          throw new Error("Erro de servidor ao salvar livro");
        }
        return response.json()
      }).then(data => {
        setBooks((prevBooks) => [...prevBooks, data])
      }
      )
      return true
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
        alert(error.message);
        return false
      }
      else {
        console.error(error);
        alert("Erro inesperado ao salvar livro");
        return false
      }
    }
  }

  return (
    <>
      <Header>
        <BrandTitle>Bookstore</BrandTitle>
        <Nav>
          <NavList>
            <li>
              <NavLink $active={view === "books"} onClick={() => setView("books")}>Lista de livros</NavLink>
            </li>
            <li>
              <NavLink $active={view === "add-book"} onClick={() => setView("add-book")}>Adicionar livro</NavLink>
            </li>
          </NavList>
        </Nav>
      </Header>
      <MainContainer>
        {view === "books" ? (
          <BookList books={books} apiUrl={apiUrl} setBooks={setBooks} />
        ) : (
          <BookForm salvarLivro={salvar} />
        )}
      </MainContainer>
    </>
  );
}