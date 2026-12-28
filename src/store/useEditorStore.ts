import { create } from "zustand"
import { TEMPLATES } from "../data/templates"

export type ViewMode = "split" | "editor" | "preview"

export interface SavedDocument {
  id:        string
  title:     string
  content:   string
  updatedAt: number
}

interface EditorState {
  content:    string
  viewMode:   ViewMode
  wordCount:  number
  charCount:  number
  savedDocs:  SavedDocument[]
  activeDocId: string | null

  setContent:    (content: string) => void
  setViewMode:   (mode: ViewMode) => void
  saveDocument:  (title: string) => void
  loadDocument:  (id: string) => void
  deleteDocument: (id: string) => void
  newDocument:   () => void
  loadTemplate:  (templateId: string) => void
}

function countWords(text: string): number {
  return text.trim() === "" ? 0 : text.trim().split(/\s+/).length
}

const STORAGE_KEY = "markdown-editor-docs"

function loadFromStorage(): SavedDocument[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SavedDocument[]) : []
  } catch {
    return []
  }
}

function saveToStorage(docs: SavedDocument[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs))
}

const INITIAL_CONTENT = `# Welcome to Markdown Editor ✨

Start writing your **Markdown** here and see the live preview on the right.

## Features
- Live split-screen preview
- Syntax highlighting with CodeMirror
- Word and character count
- Save documents locally
- Load templates
- Export as \`.md\` file

## Formatting Examples

**Bold text** and *italic text* and ~~strikethrough~~

> This is a blockquote with important information.

\`\`\`typescript
const greeting = (name: string): string => {
  return \`Hello, \${name}!\`
}
\`\`\`

| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Row 1    | Data     | More     |
| Row 2    | Data     | More     |

---

Happy writing! 🚀`

const useEditorStore = create<EditorState>((set, get) => ({
  content:     INITIAL_CONTENT,
  viewMode:    "split",
  wordCount:   countWords(INITIAL_CONTENT),
  charCount:   INITIAL_CONTENT.length,
  savedDocs:   loadFromStorage(),
  activeDocId: null,

  setContent: (content) => {
    set({
      content,
      wordCount: countWords(content),
      charCount: content.length,
    })
  },

  setViewMode: (viewMode) => set({ viewMode }),

  saveDocument: (title) => {
    const { content, savedDocs, activeDocId } = get()
    if (activeDocId) {
      const updated = savedDocs.map((d) =>
        d.id === activeDocId
          ? { ...d, title, content, updatedAt: Date.now() }
          : d,
      )
      saveToStorage(updated)
      set({ savedDocs: updated })
    } else {
      const newDoc: SavedDocument = {
        id:        `doc-${Date.now()}`,
        title,
        content,
        updatedAt: Date.now(),
      }
      const updated = [newDoc, ...savedDocs]
      saveToStorage(updated)
      set({ savedDocs: updated, activeDocId: newDoc.id })
    }
  },

  loadDocument: (id) => {
    const { savedDocs } = get()
    const doc = savedDocs.find((d) => d.id === id)
    if (!doc) return
    set({
      content:     doc.content,
      activeDocId: doc.id,
      wordCount:   countWords(doc.content),
      charCount:   doc.content.length,
    })
  },

  deleteDocument: (id) => {
    const { savedDocs, activeDocId } = get()
    const updated = savedDocs.filter((d) => d.id !== id)
    saveToStorage(updated)
    set({
      savedDocs:   updated,
      activeDocId: activeDocId === id ? null : activeDocId,
    })
  },

  newDocument: () => {
    set({
      content:     "",
      activeDocId: null,
      wordCount:   0,
      charCount:   0,
    })
  },

  loadTemplate: (templateId) => {
    const template = TEMPLATES.find((t) => t.id === templateId)
    if (!template) return
    set({
      content:     template.content,
      activeDocId: null,
      wordCount:   countWords(template.content),
      charCount:   template.content.length,
    })
  },
}))

export default useEditorStore