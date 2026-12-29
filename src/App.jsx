
import { useState } from "react";
import { NotesProvider, useNotes } from "./context/NotesContext";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import Toast from "./components/Toast";
import "./App.css";

function NotesApp() {
  const {
    notes,
    loading,
    error,
    searchNotes,
    createNote,
    updateNote,
    deleteNote,
    toggleArchive,
  } = useNotes();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [showArchived, setShowArchived] = useState(false);

  const filteredNotes = searchNotes(search).filter(
    (note) => Boolean(note.archived) === showArchived
  );

  const handleSubmit = async (noteData) => {
    if (editingNote) {
      await updateNote(editingNote.id, noteData);
    } else {
      await createNote(noteData);
    }

    setShowForm(false);
    setEditingNote(null);
  };

  return (
    <main className="app">
      <header className="header">
        <h1>My Notes</h1>
        <button onClick={() => {
          setEditingNote(null);
          setShowForm(true);
        }}>
          + Create Note
        </button>
      </header>

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <nav className="tabs">
        <button onClick={() => setShowArchived(false)}>Active Notes</button>
        <button onClick={() => setShowArchived(true)}>Archived Notes</button>
      </nav>

      {loading && <p>Loading notes...</p>}
      {error && <p className="error">{error}</p>}

      <section className="notes-list">
        {filteredNotes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={() => {
              setEditingNote(note);
              setShowForm(true);
            }}
            onDelete={() => deleteNote(note.id)}
            onArchive={() => toggleArchive(note)}
          />
        ))}
      </section>

      {!loading && filteredNotes.length === 0 && (
        <p>No notes found.</p>
      )}

      {showForm && (
        <NoteForm
          note={editingNote}
          onSubmit={handleSubmit}
          onClose={() => {
            setShowForm(false);
            setEditingNote(null);
          }}
        />
      )}

      <Toast />
    </main>
  );
}

export default function App() {
  return (
    <NotesProvider>
      <NotesApp />
    </NotesProvider>
  );
}
