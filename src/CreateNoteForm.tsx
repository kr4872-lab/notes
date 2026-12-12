import { useForm, type SubmitHandler } from "react-hook-form"
import type { Note } from "./types"
import styles from "./CreateNoteForm.module.css"

interface CreateNoteFormValues {
  title: string
  content: string
  tags: string
  hidden: boolean
}

interface CreateNoteFormProps {
  onSubmit: (note: Omit<Note, "id">) => void
}

export function CreateNoteForm({ onSubmit }: CreateNoteFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<CreateNoteFormValues>({
    mode: "onChange",
    defaultValues: {
      title: "",
      content: "",
      tags: "",
      hidden: false,
    },
  })

  const handleFormSubmit: SubmitHandler<CreateNoteFormValues> = (data) => {
    const parsedTags = data.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag !== "")

    onSubmit({
      title: data.title.trim(),
      content: data.content.trim(),
      tags: parsedTags,
      hidden: data.hidden,
      createdAt: new Date(),
    })

    reset()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(handleFormSubmit)}>
      <div className={styles.field}>
        <input
          type="text"
          className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
          placeholder="Заголовок заметки"
          {...register("title", {
            validate: (value) => value.trim().length > 0 || "Заголовок обязателен",
          })}
        />
        {errors.title && <div className={styles.error}>{errors.title.message}</div>}
      </div>

      <div className={styles.field}>
        <textarea
          className={`${styles.textarea} ${errors.content ? styles.inputError : ""}`}
          placeholder="Текст заметки"
          {...register("content", {
            validate: (value) => value.trim().length > 0 || "Контент обязателен",
          })}
        />
        {errors.content && <div className={styles.error}>{errors.content.message}</div>}
      </div>

      <div className={styles.field}>
        <input
          type="text"
          className={`${styles.input} ${errors.tags ? styles.inputError : ""}`}
          placeholder="Теги через запятую (макс. 5)"
          {...register("tags", {
            validate: (value) => {
              const parsedTags = value
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => tag !== "")

              if (parsedTags.length > 5) {
                return "Можно указать максимум 5 тегов"
              }

              return true
            },
          })}
        />
        {errors.tags && <div className={styles.error}>{errors.tags.message}</div>}
      </div>

      <div className={styles.footer}>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" className={styles.checkbox} {...register("hidden")} />
          Скрытая заметка
        </label>

        <button type="submit" className={styles.submitBtn} disabled={!isValid}>
          Создать
        </button>
      </div>
    </form>
  )
}
