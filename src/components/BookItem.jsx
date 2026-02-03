import { useState, useContext } from "react";
import BookContext from "../context/BookContext";

export default function BookItem({ book }) {
  const { toggleRead, removeBook, updateBook } = useContext(BookContext);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);

  const handleSave = () => {
    updateBook(book.id, { title, author });
    setIsEditing(false);
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      {isEditing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <br />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <strong>{book.title}</strong> — {book.author}
          <br />
          Status: {book.isRead ? "Read" : "Unread"}
          <br />
          <button onClick={() => toggleRead(book.id)}>
            Toggle Read
          </button>
          <button onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button onClick={() => removeBook(book.id)}>
            Remove
          </button>
        </>
      )}
    </div>
  );
}
