import { useContext } from "react";
import BookContext from "../context/BookContext";

export default function BookItem({ book }) {
  const { toggleRead, removeBook } = useContext(BookContext);

  return (
    <div style={{ marginBottom: "10px" }}>
      <strong>{book.title}</strong> — {book.author}
      <br />
      Status: {book.isRead ? "Read" : "Unread"}
      <br />
      <button onClick={() => toggleRead(book.id)}>
        Toggle Read
      </button>
      <button onClick={() => removeBook(book.id)}>
        Remove
      </button>
    </div>
  );
}
