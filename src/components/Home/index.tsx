import { BookList } from '../BookList';
import { BookForm } from '../Bookform';
import { MainContainer, Header, BrandTitle, Nav, NavList, NavLink } from '../../styles/universalComponents.js';
import { useEffect, useState } from 'react';
import type { Book } from '../../types/book';

const apiUrl = import.meta.env.VITE_API_URL;

export default function Home() {
  const [view, setView] = useState("books");
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    try {
      fetch(apiUrl).then(response => response.json()).then(data => {
        setBooks(data)
      })
    }
    catch (error) {
      console.log(error)
    }

  }, []);

const salvar = (book: Book) => {
  fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  }).then(response => response.json()).then(data => {
    setBooks([...books, data])
  })
  
}

  return (
    <>
      <Header>
        <BrandTitle>Bookstore</BrandTitle>
        <Nav>
          <NavList>
            <li>
              <NavLink $active={view === "books"} onClick={() => setView("books")}>Books list</NavLink>
            </li>
            <li>
              <NavLink $active={view === "add-book"} onClick={() => setView("add-book")}>Add Book</NavLink>
            </li>
          </NavList>
        </Nav>
      </Header>
      <MainContainer>
        {view === "books" ? (
          <BookList books={books} apiUrl={apiUrl} setBooks={setBooks}/>
        ) : (
          <BookForm salvarLivro={salvar} />
        )}
      </MainContainer>
    </>
  );
}