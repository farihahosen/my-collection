import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="book-card">
      <div className={`book-cover cover-${Math.abs(Number(item.id) || String(item.id).length) % 5}`}><span className="cover-mark">✳</span><span className="cover-title">{item.name}</span><span className="cover-author">{item.author || "A book in your collection"}</span></div>
      <div className="book-card-info">
        <div className="book-card-title"><h2>{item.name}</h2><span className={`status status-${(item.status || "To read").toLowerCase().replaceAll(" ", "-")}`}>{item.status || "To read"}</span></div>
        <p>{item.author || "Author not added"}</p>
        <div className="book-meta">{item.category && <span>{item.category}</span>}{item.startedAt && <span>Started {item.startedAt}</span>}{item.finishedAt && <span>Finished {item.finishedAt}</span>}</div>
      </div>
    </Link>
  );
}

export default ItemCard;
