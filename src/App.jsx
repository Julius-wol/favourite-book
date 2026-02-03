import BookProvider from "./context/BookProvider";
import BookInput from "./components/BookInput";
import BookList from "./components/BookList";

function App() {
  return (
    <BookProvider>
      <BookInput />
      <BookList />
    </BookProvider>
  );
}

export default App;
