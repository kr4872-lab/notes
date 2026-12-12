import { useState, type ChangeEvent } from "react"
import styles from "./NoteFilterForm.module.css"

interface NoteFilterFormProps {
  availableTags: string[]
  onFilterChange: (filter: string, fn: (params: URLSearchParams) => void) => void
}

export function NoteFilterForm({ availableTags, onFilterChange }: NoteFilterFormProps) {
  const [search, setSearch] = useState("")
  const [showHidden, setShowHidden] = useState(true)
  const [sortOrder, setSortOrder] = useState("desc")
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)

    const value = e.target.value.trim()
    onFilterChange("search", (params) => {
      if (value) {
        params.set("title_like", value)
      }
    })
  }

  const handleShowHiddenChange = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked
    setShowHidden(checked)

    onFilterChange("showHidden", (params) => {
      if (!checked) {
        params.set("hidden", "false")
      }
    })
  }

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const order = e.target.value
    setSortOrder(order)

    onFilterChange("sort", (params) => {
      params.set("_sort", "createdAt")
      params.set("_order", order)
    })
  }

  const handleTagToggle = (tag: string) => {
    const nextTags = selectedTags.includes(tag) ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag]

    setSelectedTags(nextTags)

    onFilterChange("tags", (params) => {
      nextTags.forEach((t) => {
        params.append("tags_like", t)
      })
    })
  }

  return (
    <div className={styles.panel}>
      <div className={styles.topRow}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Поиск по заголовку..."
          value={search}
          onChange={handleSearchChange}
        />

        <select className={styles.select} value={sortOrder} onChange={handleSortChange}>
          <option value="desc">Сначала новые</option>
          <option value="asc">Сначала старые</option>
        </select>
      </div>

      <label className={styles.checkboxLabel}>
        <input type="checkbox" className={styles.checkbox} checked={showHidden} onChange={handleShowHiddenChange} />
        Показывать скрытые
      </label>

      {availableTags.length > 0 && (
        <div className={styles.tagsSection}>
          <span className={styles.tagsLabel}>Теги:</span>
          <div className={styles.tagsList}>
            {availableTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`${styles.tagChip} ${selectedTags.includes(tag) ? styles.tagChipActive : ""}`}
                onClick={() => handleTagToggle(tag)}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
