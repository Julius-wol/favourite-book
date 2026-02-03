import { useState } from "react";
import BookContext from "./BookContext";

const initialBooks = [
    {
        id: 1,
        title: "Clean Code",
        author: "Robert C. Martin",
        isRead: true,
    },
    {
        id: 2,
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt, David Thomas",
        isRead: true,
    },
    {
        id: 3,
        title: "Deep Work",
        author: "Cal Newport",
        isRead: false,
    },
];

export default function BookProvider({ children }) {
    const [books, setBooks] = useState(initialBooks);

    const addBook = (title, author) => {
        setBooks([
            ...books,
            {
                id: Date.now(),
                title,
                author,
                isRead: false,
            },
        ]);
    };

    const toggleRead = (id) => {
        setBooks(
            books.map((b) =>
                b.id === id ? { ...b, isRead: !b.isRead } : b
            )
        );
    };

    const removeBook = (id) => {
        setBooks(books.filter((b) => b.id !== id));
    };

    const updateBook = (id, updateInfo) => {
        setBooks(
            books.map((b) => b.id === id ? { ...b, ...updateInfo } : b)
        );
    }

    return (
        <BookContext.Provider
            value={{ books, addBook, toggleRead, removeBook, updateBook }}
        >
            {children}
        </BookContext.Provider>
    );
}
