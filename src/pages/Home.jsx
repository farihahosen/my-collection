import { Link } from "react-router-dom";
import { useCollection } from "../context/CollectionContext.jsx";

function Home() {
  const { profile, books } = useCollection();
  const reading = books.filter((book) => book.status === "Reading").length;
  const finished = books.filter((book) => book.status === "Finished").length;
  return (
    <section className="welcome-hero">
      <div className="welcome-copy">
        <p className="eyebrow"><span className="eyebrow-line"></span> YOUR PERSONAL LIBRARY</p>
        <h1>Welcome back,<br /><em>{profile.name.split(" ")[0]}.</em></h1>
        <p className="welcome-description">A new chapter is always waiting. Keep your books close, track your reading, and make this little corner yours.</p>
        <Link to="/items" className="button button-primary">Explore my books <span aria-hidden="true">↗</span></Link>
        <div className="welcome-stats">
          <div><strong>{books.length}</strong><span>in your collection</span></div>
          <div><strong>{reading}</strong><span>reading now</span></div>
          <div><strong>{finished}</strong><span>finished</span></div>
        </div>
      </div>
      <div className="welcome-illustration" aria-hidden="true">
        <div className="welcome-sun"></div><div className="welcome-ring"></div>
        <div className="hero-book book-back"><i></i></div>
        <div className="hero-book book-front"><i></i><b>ONE MORE<br />CHAPTER</b><small>your reading story</small></div>
        <span className="floating-star">✳</span><span className="floating-dot"></span>
      </div>
    </section>
  );
}

export default Home;
