import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { items as starterBooks } from "../data/items.js";

const CollectionContext = createContext(null);
const PROFILE_KEY = "my-collection.profile";
const booksKey = (studentId) => `my-collection.books.${studentId.trim().toLowerCase()}`;

function readProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "null"); }
  catch { return null; }
}

function starterCollection() {
  return starterBooks.map((book) => ({ ...book, status: "To read", startedAt: "", finishedAt: "" }));
}

function readBooks(studentId) {
  try {
    const saved = localStorage.getItem(booksKey(studentId));
    return saved ? JSON.parse(saved) : starterCollection();
  } catch { return starterCollection(); }
}

export function CollectionProvider({ children }) {
  const [profile, setProfile] = useState(readProfile);
  const [books, setBooks] = useState(() => {
    const savedProfile = readProfile();
    return savedProfile ? readBooks(savedProfile.studentId) : [];
  });

  useEffect(() => {
    if (profile) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      localStorage.setItem(booksKey(profile.studentId), JSON.stringify(books));
    } else {
      localStorage.removeItem(PROFILE_KEY);
    }
  }, [profile, books]);

  function login(name, studentId) {
    const nextProfile = { name: name.trim(), studentId: studentId.trim() };
    setBooks(readBooks(nextProfile.studentId));
    setProfile(nextProfile);
  }
  function logout() { setProfile(null); setBooks([]); }
  function addBook(book) {
    setBooks((current) => [{ ...book, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` }, ...current]);
  }
  function updateBook(updatedBook) {
    setBooks((current) => current.map((book) => String(book.id) === String(updatedBook.id) ? updatedBook : book));
  }

  const value = useMemo(() => ({ profile, books, login, logout, addBook, updateBook }), [profile, books]);
  return <CollectionContext.Provider value={value}>{children}</CollectionContext.Provider>;
}

export function useCollection() {
  const context = useContext(CollectionContext);
  if (!context) throw new Error("useCollection must be used inside CollectionProvider");
  return context;
}
