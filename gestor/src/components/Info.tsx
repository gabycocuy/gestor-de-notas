import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

function Info() {
  const notes = useSelector((state: RootState) => state.notes.notes);

  const total = notes.length;
  const last = notes[notes.length - 1];

  return (
    <div>
      <p>Total de notas: {total}</p>
      <p>Última nota: {last ? last.title : "Ninguna"}</p>
    </div>
  );
}

export default Info;
