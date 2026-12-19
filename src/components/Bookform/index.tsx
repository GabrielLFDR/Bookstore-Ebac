import { useState } from 'react';
import type { Book } from '../../types/book';
import { Form, FormTitle, Field, Label, Input, Button, CardHighlight } from '../../styles/universalComponents';

export function BookForm(props: {salvarLivro: (book: Book) => Promise<boolean>}) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState(false);
    

    const salvarLivro = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(title.trim() === '' || author.trim() === ''){
            window.alert("Preencha todos os campos")
            return;
        }
        const newBook: Book = {
            title: title,
            author: author,
            status: status,
        };
        const resposta:boolean = await props.salvarLivro(newBook)
        if(resposta){
            window.alert("Livro adicionado com sucesso!")
            setTitle('');
            setAuthor('');
            setStatus(false);
        } 

    }
        return (
            <>
                <FormTitle>Adicionar Novo Livro</FormTitle>
                <Form onSubmit={salvarLivro}>
                    <Field>
                        <Label htmlFor="title">Título:</Label>
                        <Input type="text" id="title" name="title" value={title} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)} />
                    </Field>
                    <Field>
                        <Label htmlFor="author">Autor:</Label>
                        <Input type="text" id="author" name="author" value={author} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)} />
                    </Field>
                    <Field>
                        <Label htmlFor="status">Status:</Label>

                        <CardHighlight $clickable onClick={() => setStatus(!status)}>{status ? 'Lido' : 'Não lido'}</CardHighlight>
                    </Field>
                    <Button type="submit">Adicionar Livro</Button>
                </Form>
            </>
        );
    }
