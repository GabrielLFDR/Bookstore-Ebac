import type { Book } from '../../types/book';
import { Card, CardBody, CardTitle, CardDescription, CardHighlight, Button, Input } from '../../styles/universalComponents.js';
import { useState } from 'react';

export function BookItem({ book, deletar, editar }: { book: Book, deletar: (id: string) => void, editar: (id: string, updatedBook: Book) => void }) {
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
                <CardDescription>Author: {book.author}</CardDescription>
                <CardHighlight>{book.status ? 'Available' : 'Not Available'}</CardHighlight>
                <Button $variant='secondary' onClick={() => setIsEditing(true)}>Edit</Button>
                <Button $variant='danger' onClick={() => deletar(book._id)}>Delete</Button>
            </CardBody> :
                <CardBody>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder='title' />
                    <Input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder='author' />
                    <CardHighlight $clickable onClick={() => setStatus(!status)}>{status ? 'Available' : 'Not Available'}</CardHighlight>
                    <Button $variant='primary' onClick={() => salvar()}>salvar</Button>
                    <Button $variant='danger' onClick={() => cancelarEdicao()}>Cancelar</Button>
                </CardBody>}
        </Card>
    );
}