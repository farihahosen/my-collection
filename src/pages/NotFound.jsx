import { Link } from "react-router-dom";

function NotFound() {
  return (
    <>
      <h1>404</h1>
      <p>This page does not exist.</p>
      <Link to="/" className="button">Go home</Link>
    </>
  );
}

export default NotFound;
