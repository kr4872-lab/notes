import { useState, type FormEvent } from "react";
import type { Note } from "./types";
import styles from "./CreateNoteForm.module.css";

interface CreateNoteFormProps {
  onSubmit: (note: Note) => void;
}

export function CreateNoteForm({ onSubmit }: CreateNoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [hidden, setHidden] = useState(false);

  const [titleError, setTitleError] = useState("");
  const [tagsError, setTagsError] = useState("");
  const [contentError, setContentError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const currentTitle = title.trim();
    const currentContent = content.trim();
    const currentTags = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "");

    let hasError = false;

    if (!currentTitle) {
      setTitleError("Заголовок обязателен");
      hasError = true;
    } else {
      setTitleError("");
    }

    if (!currentContent) {
      setContentError("Контент обязателен");
      hasError = true;
    } else {
      setContentError("");
    }

    if (currentTags.length > 5) {
      setTagsError("Можно указать максимум 5 тегов");
      hasError = true;
    } else {
      setTagsError("");
    }

    if (hasError) {
      return;
    }

    const newNote: Note = {
      id: Date.now().toString(),
      title: currentTitle,
      content: currentContent,
      createdAt: new Date(),
      hidden,
      tags: currentTags,
    };

    onSubmit(newNote);

    setTitle("");
    setContent("");
    setTags("");
    setHidden(false);
    setTitleError("");
    setContentError("");
    setTagsError("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <input
          type="text"
          className={`${styles.input} ${titleError ? styles.inputError : ""}`}
          placeholder="Заголовок заметки"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (titleError) setTitleError("");
          }}
        />
        {titleError && <div className={styles.error}>{titleError}</div>}
      </div>

      <div className={styles.field}>
        <textarea
          className={`${styles.textarea} ${
            contentError ? styles.inputError : ""
          }`}
          placeholder="Текст заметки"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (contentError) setContentError("");
          }}
        />
        {contentError && <div className={styles.error}>{contentError}</div>}
      </div>

      <div className={styles.field}>
        <input
          type="text"
          className={`${styles.input} ${tagsError ? styles.inputError : ""}`}
          placeholder="Теги через запятую (макс. 5)"
          value={tags}
          onChange={(e) => {
            setTags(e.target.value);
            if (tagsError) setTagsError("");
          }}
        />
        {tagsError && <div className={styles.error}>{tagsError}</div>}
      </div>

      <div className={styles.footer}>
        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={hidden}
            onChange={(e) => setHidden(e.target.checked)}
          />
          Скрытая заметка
        </label>

        <button type="submit" className={styles.submitBtn}>
          Создать
        </button>
      </div>
    </form>
  );
}
