import { useContext } from "react";
import BookContext from "../context/BookContext";
import BookItem from "./BookItem";

export default function BookList() {
    const { books } = useContext(BookContext);

    return (
        <div>
            <h2>Favorite Books</h2>
            {books.map((book) => (
                <BookItem key={book.id} book={book} />
            ))}
        </div>
    );
}
