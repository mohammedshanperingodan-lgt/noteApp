
import { useNotes } from "../context/NotesContext";

function Toast() {
  const { toast } = useNotes();

  if (!toast) return null;

  return <div className="toast">{toast}</div>;
}

export default Toast;
