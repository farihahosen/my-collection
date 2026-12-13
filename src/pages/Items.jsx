import { useMemo, useState } from "react";
import ItemCard from "../components/ItemCard.jsx";
import { useCollection } from "../context/CollectionContext.jsx";

const emptyForm = { name: "", author: "", category: "", year: "", status: "To read", startedAt: "", finishedAt: "" };

function Items() {
  const { books, addBook } = useCollection();
  const [search, setSearch] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const filtered = useMemo(() => books.filter((book) => `${book.name} ${book.author} ${book.category}`.toLowerCase().includes(search.trim().toLowerCase())), [books, search]);

  function handleSubmit(event) {
    event.preventDefault();
    if (form.startedAt && form.finishedAt && form.finishedAt < form.startedAt) {
      setError("Finished date must be the same as or after the start date.");
      return;
    }
    addBook({ ...form, year: form.year ? Number(form.year) : "" });
    setForm(emptyForm);
    setError("");
    setIsAdding(false);
  }

  return (
    <section className="books-page">
      <div className="page-heading-row">
        <div><p className="eyebrow">THE READING SHELF</p><h1>My books<span className="heading-count">{books.length}</span></h1><p className="muted-copy">Every story you’ve started, saved, or finished.</p></div>
        <button className="add-book-button" onClick={() => setIsAdding(true)} aria-label="Add a new book" title="Add a new book"><span>＋</span><b>Add a book</b></button>
      </div>
      <div className="books-toolbar"><label className="search-wrap"><span aria-hidden="true">⌕</span><input type="search" placeholder="Find a book or author..." aria-label="Search books" value={search} onChange={(event) => setSearch(event.target.value)} /></label><span className="result-count">Showing {filtered.length} of {books.length}</span></div>
      {filtered.length === 0 ? <div className="empty-state"><span>✳</span><h2>{books.length ? "No books found" : "Your shelf is waiting"}</h2><p>{books.length ? "Try a different title or author." : "Add your first book and begin tracking your reading."}</p>{!books.length && <button className="button button-primary" onClick={() => setIsAdding(true)}>＋ Add your first book</button>}</div> : <div className="book-grid">{filtered.map((book) => <ItemCard key={book.id} item={book} />)}</div>}

      {isAdding && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsAdding(false); }}>
        <section className="book-modal" role="dialog" aria-modal="true" aria-labelledby="add-book-title">
          <button className="modal-close" onClick={() => setIsAdding(false)} aria-label="Close">×</button>
          <p className="eyebrow">GROW YOUR SHELF</p><h2 id="add-book-title">Add a book</h2><p className="modal-intro">Save a new title and keep track of your reading journey.</p>
          <form className="book-form" onSubmit={handleSubmit}>
            <label>Book title *<input autoFocus required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="What are you reading?" /></label>
            <div className="form-row"><label>Author<input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} placeholder="Author name" /></label><label>Category<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Novel, science..." /></label></div>
            <div className="form-row"><label>Published year<input type="number" min="0" max="2100" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} placeholder="Optional" /></label><label>Reading status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>To read</option><option>Reading</option><option>Finished</option></select></label></div>
            <div className="form-row"><label>Started reading<input type="date" value={form.startedAt} onChange={(e) => setForm({ ...form, startedAt: e.target.value })} /></label><label>Finished reading<input type="date" value={form.finishedAt} onChange={(e) => setForm({ ...form, finishedAt: e.target.value })} /></label></div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="modal-actions"><button type="button" className="button button-quiet" onClick={() => setIsAdding(false)}>Cancel</button><button type="submit" className="button button-primary">Save to my shelf</button></div>
          </form>
          <p className="storage-note">Your collection is saved in this browser.</p>
        </section>
      </div>}
    </section>
  );
}

export default Items;
