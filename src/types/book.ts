export type Book = {
    title: string;
    author: string;
    status: boolean;
}

export type RegisteredBook = Book & {
    _id: string;
}