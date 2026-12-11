import { useEffect, useState } from "react";
import type { Note, NoteDTO } from "./types";
import { mapNoteFromDTO } from "./utils";
import { NoteCard } from "./NoteCard";
import { CreateNoteForm } from "./CreateNoteForm";
import styles from "./App.module.css";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const res = await fetch("http://localhost:3000/notes");
        if (!res.ok) {
          throw new Error("Ошибка загрузки заметок");
        }
        const data: NoteDTO[] = await res.json();
        setNotes(data.map(mapNoteFromDTO));
      } catch (error) {
        console.error(error);
      }
    };

    loadNotes();
  }, []);

  const handleSubmit = async (note: Note) => {
    try {
      const res = await fetch("http://localhost:3000/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      });
      if (!res.ok) {
        throw new Error("Ошибка создания заметки");
      }
      const data: NoteDTO = await res.json();
      setNotes([...notes, mapNoteFromDTO(data)]);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteNotes = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:3000/notes/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        throw new Error("Ошибка удаления заметки");
      }
      setNotes(
        notes.filter((note) => {
          return note.id !== id;
        }),
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Мои заметки</h1>

      <CreateNoteForm onSubmit={handleSubmit} />

      {notes.length === 0 ? (
        <p className={styles.empty}>Заметок пока нет — создайте первую!</p>
      ) : (
        <div className={styles.notesGrid}>
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={deleteNotes} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
