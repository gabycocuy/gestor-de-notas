import { useSelector, useDispatch } from "react-redux";
import { deleteNote } from "../features/notes/notesSlice";
import type { RootState } from "../app/store";

function NotesList() {
  const notes = useSelector((state: RootState) => state.notes.notes);
  const dispatch = useDispatch();

  return (
    <div>
      {notes.map((note, i) => (
        <div key={i}>
          <h3>{note.title}</h3>
          <p>{note.description}</p>
          <button onClick={() => dispatch(deleteNote(i))}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}

export default NotesList;
