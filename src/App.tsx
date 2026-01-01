import { Link, NavLink, Outlet, Route, Routes, useParams } from "react-router";
import { notes } from "./notes";

function Layout() {
  return (
    <div className="page">
      <header>
        <h1>Static Notes</h1>
        <nav>
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/notes">Notes</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

function Home() {
  return (
    <section>
      <h2>Welcome</h2>
      <p>A tiny client-side app with routes handled in the browser.</p>
    </section>
  );
}

function NotesLayout() {
  return (
    <section>
      <h2>Notes</h2>
      <Outlet />
    </section>
  );
}

function NotesList() {
  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>
          <Link to={`/notes/${note.id}`}>{note.title}</Link>
        </li>
      ))}
    </ul>
  );
}

function NoteDetail() {
  const { id } = useParams();
  const note = notes.find((candidate) => String(candidate.id) === id);
  if (!note) {
    return <p>No note with id {id}.</p>;
  }
  return (
    <article>
      <h3>{note.title}</h3>
      <p>{note.body}</p>
      <Link to="/notes">Back to notes</Link>
    </article>
  );
}

function About() {
  return (
    <section>
      <h2>About</h2>
      <p>This site has no backend. Every page is rendered in the browser.</p>
    </section>
  );
}

function NotFound() {
  return (
    <section>
      <h2>Not found</h2>
      <Link to="/">Go home</Link>
    </section>
  );
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="notes" element={<NotesLayout />}>
          <Route index element={<NotesList />} />
          <Route path=":id" element={<NoteDetail />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
