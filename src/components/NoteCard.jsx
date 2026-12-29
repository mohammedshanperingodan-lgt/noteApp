
function NoteCard({ note, onEdit, onDelete, onArchive }) {
  return (
    <div
      className="note-card"
      style={{ backgroundColor: note.color }}
    >
      <h2>{note.title}</h2>

      <p>{note.content}</p>

      <div className="tags">
        {note.tags?.map((tag, index) => (
          <span key={index}>#{tag}</span>
        ))}
      </div>

      <small>
        Created: {new Date(note.createdAt).toLocaleDateString()}
      </small>

      <div className="note-actions">
        <button onClick={onEdit}>Edit</button>

        <button onClick={onArchive}>
          {note.archived ? "Restore" : "Archive"}
        </button>

        <button onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

export default NoteCard;
