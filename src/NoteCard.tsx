import type { Note } from "./types";
import styles from "./NoteCard.module.css";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>{note.title}</h2>
        {note.hidden && <span className={styles.hiddenBadge}>Скрытая</span>}
      </div>

      <p className={styles.content}>{note.content}</p>

      {note.tags.length > 0 && (
        <div className={styles.tags}>
          {note.tags.map((tag, index) => (
            <span key={`${tag}-${index}`} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className={styles.row}>
        <span>{note.createdAt.toLocaleDateString()}</span>
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={() => onDelete(note.id)}
        >
          Удалить
        </button>
      </div>
    </div>
  );
}
