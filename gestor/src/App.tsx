import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import Info from "./components/Info";

function App() {
  return (
    <div>
      <h1>Gestor de Notas</h1>
      <Info />
      <NoteForm />
      <NotesList />
    </div>
  );
}

export default App;
