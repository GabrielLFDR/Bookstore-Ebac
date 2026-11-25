import type { Book } from '../../types/book';
import { Grid } from '../../styles/universalComponents.js';
import { BookItem } from '../BookItem/index.js';

export function BookList({ books, apiUrl, setBooks }: { books: Book[], apiUrl: string, setBooks: React.Dispatch<React.SetStateAction<Book[]>> }) {

    const deletar = (id: string) => {
        try {
            fetch(apiUrl + '/' + id, {
                method: 'DELETE',
            }).then(response => response.json()).then(data => {
                setBooks((prevBooks) => prevBooks.filter((book) => book._id !== data._id));
            })
        }
        catch (error) {
            console.log(error)
        }

    }
    const editar = (id: string, updatedBook: Book) => {
        try {
            fetch(apiUrl + '/' + id, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedBook),
            }).then(response => response.json()).then(data => {
                setBooks((prevBooks) => prevBooks.map((book) => book._id === data._id ? data : book));
            })
        }
        catch (error) {
            console.log(error)
        }

    }
    return (
        <Grid>
            {books.map((book) => (<BookItem key={book._id} book={book} deletar={deletar} editar={editar} />))}
        </Grid>
    );
}
