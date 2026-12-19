import type { Book, RegisteredBook } from '../../types/book';
import { Grid } from '../../styles/universalComponents';
import { BookItem } from '../BookItem';

export function BookList({ books, apiUrl, setBooks }: { books: RegisteredBook[], apiUrl: string, setBooks: React.Dispatch<React.SetStateAction<RegisteredBook[]>> }) {

    const deletar = async (id: string) => {
        try {
            await fetch(apiUrl + '/' + id, {
                method: 'DELETE',
            }).then(response => {
                if (!response.ok) { throw new Error('Erro ao deletar livro') }
                setBooks((prevBooks) => prevBooks.filter((book) => book._id !== id))
            })}
        catch (error) {
            console.log(error)
        }

    }
    const editar = async (id: string, updatedBook: Book) => {
        const changedBook: RegisteredBook = { _id:id, ...updatedBook }
        try {
            await fetch(apiUrl + '/' + id, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedBook),
            }).then(response => {
                if (!response.ok) { throw new Error('Erro ao editar livro') }
                setBooks((prevBooks) => prevBooks.map((book) => book._id === id ? changedBook : book));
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
