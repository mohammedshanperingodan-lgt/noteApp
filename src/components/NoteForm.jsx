
import { useState } from "react";

function NoteForm({ note, onSubmit, onClose }) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [color, setColor] = useState(note?.color || "#fff3cd");
  const [tags, setTags] = useState(note?.tags?.join(", ") || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content");
      return;
    }

    onSubmit({
      title,
      content,
      color,
      tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    });
  };

  return (
    <div className="modal">
      <form className="note-form" onSubmit={handleSubmit}>
        <h2>{note ? "Edit Note" : "Create Note"}</h2>

        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <label>Choose note color</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <input
          type="text"
          placeholder="Tags (example: React, Study)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />

        <div className="form-actions">
          <button type="submit">Save Note</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default NoteForm;
