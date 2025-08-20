import { useState } from "react";
import { Link } from "react-router-dom";
import { books } from "../data";

export default function Home() {
    const [q, setQ] = useState("");

    const filtered = books.filter(b =>
        b.title.toLowerCase().includes(q.toLowerCase())
    );

  return (
    <div>
        <h2>Book list</h2>
        <input
            placeholder="Search…"
            value={q}
            onChange={e => setQ(e.target.value)}
        />

        <ul>
            {filtered.map(b => (
                <li key={b.id}>
                    <Link to={`/book/${b.id}`}>{b.title}</Link> — {b.author}
                </li>
            ))}
        </ul>
    </div>
  );
}
