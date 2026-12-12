import { useEffect, useState } from "react"
import type { Note, NoteDTO, NoteFilters } from "./types"
import { mapNoteFromDTO } from "./utils"
import { NoteCard } from "./NoteCard"
import { CreateNoteForm } from "./CreateNoteForm"
import { NoteFilterForm } from "./NoteFilterForm"
import styles from "./App.module.css"

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [availableTags, setAvailableTags] = useState<string[]>([])
  const [filters, setFilters] = useState<NoteFilters>({
    sort: (params) => {
      params.set("_sort", "createdAt")
      params.set("_order", "desc")
    },
  })

  const handleFilterChange = (filter: string, fn: (params: URLSearchParams) => void) => {
    setFilters((prev) => ({
      ...prev,
      [filter]: fn,
    }))
  }

  useEffect(() => {
    const loadTags = async () => {
      try {
        const res = await fetch("http://localhost:3000/notes")
        if (!res.ok) {
          throw new Error("Ошибка загрузки тегов")
        }
        const data: NoteDTO[] = await res.json()
        const tags = Array.from(new Set(data.flatMap((note) => note.tags))).sort()
        setAvailableTags(tags)
      } catch (error) {
        console.error(error)
      }
    }

    loadTags()
  }, [])

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const params = new URLSearchParams()
        Object.values(filters).forEach((fn) => fn(params))

        const query = params.toString()
        const url = `http://localhost:3000/notes${query ? `?${query}` : ""}`

        const res = await fetch(url)
        if (!res.ok) {
          throw new Error("Ошибка загрузки заметок")
        }
        const data: NoteDTO[] = await res.json()
        setNotes(data.map(mapNoteFromDTO))
      } catch (error) {
        console.error(error)
      }
    }

    loadNotes()
  }, [filters])

  const handleSubmit = async (note: Omit<Note, "id">) => {
    try {
      const res = await fetch("http://localhost:3000/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(note),
      })
      if (!res.ok) {
        throw new Error("Ошибка создания заметки")
      }
      const data: NoteDTO = await res.json()
      const createdNote = mapNoteFromDTO(data)

      setNotes((prevNotes) => [createdNote, ...prevNotes])
      setAvailableTags((prevTags) => Array.from(new Set([...prevTags, ...createdNote.tags])).sort())
    } catch (error) {
      console.error(error)
    }
  }

  const deleteNotes = async (id: string) => {
    try {
      const res = await fetch(`http://localhost:3000/notes/${id}`, {
        method: "DELETE",
      })
      if (!res.ok) {
        throw new Error("Ошибка удаления заметки")
      }
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id))
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Мои заметки</h1>

      <CreateNoteForm onSubmit={handleSubmit} />

      <NoteFilterForm availableTags={availableTags} onFilterChange={handleFilterChange} />

      {notes.length === 0 ? (
        <p className={styles.empty}>Заметкок нету</p>
      ) : (
        <div className={styles.notesGrid}>
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onDelete={deleteNotes} />
          ))}
        </div>
      )}
    </div>
  )
}

export default App
