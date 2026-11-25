import { useState } from 'react';
import type { Book } from '../../types/book';
import { Form, FormTitle, Field, Label, Input, Button, CardHighlight } from '../../styles/universalComponents.js'; 

export function BookForm(props: {salvarLivro: (book: Book) => void}) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState(false);
    

    const salvarLivro = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const newBook: Book = {
            title: title,
            author: author,
            status: status,
        };
        props.salvarLivro(newBook)
        window.alert("Livro adicionado com sucesso!")
        setTitle('');
        setAuthor('');
        setStatus(false);
    }
        return (
            <>
                <FormTitle>Adicionar Novo Livro</FormTitle>
                <Form onSubmit={salvarLivro}>
                    <Field>
                        <Label htmlFor="title">Título:</Label>
                        <Input type="text" id="title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </Field>
                    <Field>
                        <Label htmlFor="author">Author:</Label>
                        <Input type="text" id="author" name="author" value={author} onChange={(e) => setAuthor(e.target.value)} />
                    </Field>
                    <Field>
                        <Label htmlFor="status">Status:</Label>

                        <CardHighlight $clickable onClick={() => setStatus(!status)}>{status ? 'Available' : 'Not Available'}</CardHighlight>
                    </Field>
                    <Button type="submit">Adicionar Livro</Button>
                </Form>
            </>
        );
    }
