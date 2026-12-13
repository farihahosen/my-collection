import { useState } from "react";

function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  function submit(event) {
    event.preventDefault();
    if (name.trim() && studentId.trim()) onLogin(name, studentId);
  }

  return (
    <main className="login-screen">
      <section className="login-card">
        <div className="brand-mark">B<span>·</span></div>
        <p className="eyebrow">Your reading corner</p>
        <h1>Every book has a place.<br /><em>Start with yours.</em></h1>
        <p className="login-copy">Enter your name and student ID to open your personal collection on this device.</p>
        <form className="login-form" onSubmit={submit}>
          <label>Your name<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Fariha Hosen" required /></label>
          <label>Student ID<input value={studentId} onChange={(event) => setStudentId(event.target.value)} placeholder="Enter your student ID" required /></label>
          <button className="button button-primary login-submit" type="submit">Open my collection <span aria-hidden="true">↗</span></button>
        </form>
        <p className="local-note"><span aria-hidden="true">●</span> Your details and books are saved only in this browser.</p>
      </section>
      <aside className="login-art" aria-hidden="true">
        <div className="art-orbit orbit-a"></div><div className="art-orbit orbit-b"></div>
        <div className="book-stack"><span></span><span></span><span></span></div>
        <span className="art-star star-a">✳</span><span className="art-star star-b">✦</span>
        <p>A quiet place<br />for every story.</p>
      </aside>
    </main>
  );
}

export default Login;
