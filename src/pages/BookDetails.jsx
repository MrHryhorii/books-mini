import { useParams } from "react-router-dom";
import { books } from "../data";

export default function BookDetails() {
    const { id } = useParams();
    const book = books.find(b => b.id === Number(id));

    if (!book) return <p>Book not found.</p>;

    return (
        <div>
        <h2>{book.title}</h2>
        <p><b>Author:</b> {book.author}</p>
        <p>ID: {book.id}</p>
        </div>
    );
}
