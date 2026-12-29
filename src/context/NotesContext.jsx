
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const NotesContext = createContext();

const API_URL = "http://localhost:3000/notes";

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setNotes(response.data);
      setError("");
    } catch {
      setError("Unable to load notes. Check JSON Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const createNote = async (noteData) => {
    try {
      const now = new Date().toISOString();

      const newNote = {
        ...noteData,
        archived: false,
        stock: 1,
        createdAt: now,
        updatedAt: now,
      };

      const response = await axios.post(API_URL, newNote);
      setNotes((prev) => [...prev, response.data]);
      showToast("Note created successfully!");
    } catch {
      setError("Unable to create note.");
    }
  };

  const updateNote = async (id, noteData) => {
    try {
      const existingNote = notes.find((note) => note.id === id);

      const response = await axios.put(`${API_URL}/${id}`, {
        ...existingNote,
        ...noteData,
        updatedAt: new Date().toISOString(),
      });

      setNotes((prev) =>
        prev.map((note) => note.id === id ? response.data : note)
      );
      showToast("Note updated successfully!");
    } catch {
      setError("Unable to update note.");
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setNotes((prev) => prev.filter((note) => note.id !== id));
      showToast("Note deleted successfully!");
    } catch {
      setError("Unable to delete note.");
    }
  };

  const toggleArchive = async (note) => {
    try {
      const response = await axios.patch(`${API_URL}/${note.id}`, {
        archived: !note.archived,
        updatedAt: new Date().toISOString(),
      });

      setNotes((prev) =>
        prev.map((item) => item.id === note.id ? response.data : item)
      );

      showToast(note.archived ? "Note restored!" : "Note archived!");
    } catch {
      setError("Unable to archive note.");
    }
  };

  const searchNotes = (search) => {
    return notes.filter((note) =>
      `${note.title} ${note.content} ${(note.tags || []).join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        loading,
        error,
        toast,
        createNote,
        updateNote,
        deleteNote,
        toggleArchive,
        searchNotes,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export const useNotes = () => useContext(NotesContext);