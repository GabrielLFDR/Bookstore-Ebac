import type { Book, RegisteredBook } from '../../types/book';
import { Card, CardBody, CardTitle, CardDescription, CardHighlight, Button, Input } from '../../styles/universalComponents';
import { useState } from 'react';

export function BookItem({ book, deletar, editar }: { book: RegisteredBook, deletar: (id: string) => void, editar: (id: string, updatedBook: Book) => void }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(book.title);
    const [author, setAuthor] = useState(book.author);
    const [status, setStatus] = useState(book.status);

    const salvar = () => {
        const updatedBook: Book = {
            title: title,
            author: author,
            status: status,
        };
        editar(book._id, updatedBook);
        setIsEditing(false);
    };
    const cancelarEdicao = () => {
        setIsEditing(false);
        setTitle(book.title);
        setAuthor(book.author);
        setStatus(book.status);
    }


    return (
        <Card>
            {!isEditing ? <CardBody>
                <CardTitle>{book.title}</CardTitle>
                <CardDescription>Autor: {book.author}</CardDescription>
                <CardHighlight>{book.status ? 'Lido' : 'Não lido'}</CardHighlight>
                <Button $variant='secondary' onClick={() => setIsEditing(true)}>Editar</Button>
                <Button $variant='danger' onClick={() => deletar(book._id)}>Excluir</Button>
            </CardBody> :
                <CardBody>
                    <Input value={title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)} placeholder='Título' />
                    <Input value={author} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)} placeholder='Autor' />
                    <CardHighlight $clickable onClick={() => setStatus(!status)}>{status ? 'Lido' : 'Não lido'}</CardHighlight>
                    <Button $variant='primary' onClick={() => salvar()}>Salvar</Button>
                    <Button $variant='danger' onClick={() => cancelarEdicao()}>Cancelar</Button>
                </CardBody>}
        </Card>
    );
}