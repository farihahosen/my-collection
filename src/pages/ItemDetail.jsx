import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCollection } from "../context/CollectionContext.jsx";

function ItemDetail() {
  const { id } = useParams();
  const { books, updateBook } = useCollection();
  const item = books.find((book) => String(book.id) === id);
  const [saved, setSaved] = useState(false);

  if (!item) return <div className="empty-state"><span>✳</span><h1>Book not found</h1><p>This title may have been removed from the collection.</p><Link to="/items" className="button button-primary">Back to my books</Link></div>;

  function saveReadingDetails(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextBook = { ...item, status: formData.get("status"), startedAt: formData.get("startedAt"), finishedAt: formData.get("finishedAt") };
    if (nextBook.startedAt && nextBook.finishedAt && nextBook.finishedAt < nextBook.startedAt) return;
    updateBook(nextBook);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  }

  return (
    <section className="detail-page">
      <Link to="/items" className="back-link">← Back to my books</Link>
      <div className="detail-layout">
        <div className={`detail-cover book-cover cover-${Math.abs(Number(item.id) || String(item.id).length) % 5}`}><span className="cover-mark">✳</span><span className="cover-title">{item.name}</span><span className="cover-author">{item.author || "A book in your collection"}</span></div>
        <div className="detail-content"><p className="eyebrow">YOUR READING JOURNEY</p><h1>{item.name}</h1><p className="detail-author">{item.author || "Author not added"}</p>
          <div className="detail-facts">{item.category && <div><span>Category</span><strong>{item.category}</strong></div>}{item.year && <div><span>Published</span><strong>{item.year}</strong></div>}<div><span>Current status</span><strong>{item.status || "To read"}</strong></div></div>
          <form className="reading-form" onSubmit={saveReadingDetails}><p className="eyebrow">READING DATES</p><div className="form-row"><label>Started reading<input name="startedAt" type="date" defaultValue={item.startedAt || ""} /></label><label>Finished reading<input name="finishedAt" type="date" defaultValue={item.finishedAt || ""} min={item.startedAt || undefined} /></label></div><label>Reading status<select name="status" defaultValue={item.status || "To read"}><option>To read</option><option>Reading</option><option>Finished</option></select></label><button className="button button-primary" type="submit">Save reading details</button>{saved && <span className="saved-message" role="status">Saved to your collection ✓</span>}</form>
        </div>
      </div>
    </section>
  );
}

export default ItemDetail;
