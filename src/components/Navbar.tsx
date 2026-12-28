import React, { useState } from "react"
import useEditorStore from "../store/useEditorStore"
import { useExport } from "../hooks/useExport"
import { TEMPLATES } from "../data/templates"
import type { ViewMode } from "../store/useEditorStore"

const VIEW_MODES: { mode: ViewMode; label: string; icon: string }[] = [
  { mode: "editor",  label: "Editor",  icon: "✏️" },
  { mode: "split",   label: "Split",   icon: "⬜" },
  { mode: "preview", label: "Preview", icon: "👁️" },
]

const Navbar: React.FC = () => {
  const viewMode      = useEditorStore((s) => s.viewMode)
  const wordCount     = useEditorStore((s) => s.wordCount)
  const charCount     = useEditorStore((s) => s.charCount)
  const setViewMode   = useEditorStore((s) => s.setViewMode)
  const saveDocument  = useEditorStore((s) => s.saveDocument)
  const newDocument   = useEditorStore((s) => s.newDocument)
  const loadTemplate  = useEditorStore((s) => s.loadTemplate)
  const activeDocId   = useEditorStore((s) => s.activeDocId)
  const savedDocs     = useEditorStore((s) => s.savedDocs)
  const loadDocument  = useEditorStore((s) => s.loadDocument)
  const deleteDocument = useEditorStore((s) => s.deleteDocument)
  const { exportMarkdown } = useExport()

  const [showSave,     setShowSave]     = useState(false)
  const [showDocs,     setShowDocs]     = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [saveTitle,    setSaveTitle]    = useState("")

  const handleSave = () => {
    if (!saveTitle.trim()) return
    saveDocument(saveTitle.trim())
    setSaveTitle("")
    setShowSave(false)
  }

  return (
    <header className="flex flex-shrink-0 items-center justify-between border-b border-gray-800 bg-gray-950 px-4 py-2">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <span className="text-xl">📝</span>
        <span className="font-bold text-white hidden sm:block">MarkdownEditor</span>
      </div>

      {/* Center — view mode */}
      <div className="flex items-center gap-1 rounded-xl border border-gray-800 bg-gray-900 p-1">
        {VIEW_MODES.map(({ mode, label, icon }) => (
          <button
            key={mode}
            onClick={() => setViewMode(mode)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === mode
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-2">
        {/* Word count */}
        <span className="hidden text-xs text-gray-500 sm:block">
          {wordCount}w · {charCount}c
        </span>

        {/* Templates */}
        <div className="relative">
          <button
            onClick={() => { setShowTemplates((p) => !p); setShowDocs(false); setShowSave(false) }}
            className="rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-gray-700 transition-colors"
          >
            Templates
          </button>
          {showTemplates && (
            <div className="absolute right-0 top-9 z-50 w-44 rounded-xl border border-gray-700 bg-gray-900 shadow-xl">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => { loadTemplate(t.id); setShowTemplates(false) }}
                  className="block w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-800 hover:text-white first:rounded-t-xl last:rounded-b-xl transition-colors"
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Saved docs */}
        <div className="relative">
          <button
            onClick={() => { setShowDocs((p) => !p); setShowTemplates(false); setShowSave(false) }}
            className="rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-gray-700 transition-colors"
          >
            Docs {savedDocs.length > 0 && `(${savedDocs.length})`}
          </button>
          {showDocs && (
            <div className="absolute right-0 top-9 z-50 w-64 rounded-xl border border-gray-700 bg-gray-900 shadow-xl">
              <button
                onClick={() => { newDocument(); setShowDocs(false) }}
                className="block w-full px-4 py-2.5 text-left text-sm font-semibold text-blue-400 hover:bg-gray-800 rounded-t-xl transition-colors"
              >
                + New Document
              </button>
              {savedDocs.length === 0 ? (
                <p className="px-4 py-3 text-xs text-gray-500">No saved documents.</p>
              ) : (
                savedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className={`flex items-center justify-between px-4 py-2.5 hover:bg-gray-800 transition-colors ${
                      activeDocId === doc.id ? "bg-gray-800" : ""
                    }`}
                  >
                    <button
                      onClick={() => { loadDocument(doc.id); setShowDocs(false) }}
                      className="flex-1 text-left text-sm text-gray-300 truncate"
                    >
                      {doc.title}
                    </button>
                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className="ml-2 text-xs text-red-400 hover:text-red-300"
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Export */}
        <button
          onClick={() => exportMarkdown("document.md")}
          className="rounded-lg bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-gray-700 transition-colors"
        >
          Export
        </button>

        {/* Save */}
        <div className="relative">
          <button
            onClick={() => {
              if (activeDocId) {
                const doc = savedDocs.find((d) => d.id === activeDocId)
                if (doc) { saveDocument(doc.title); return }
              }
              setShowSave((p) => !p)
              setShowDocs(false)
              setShowTemplates(false)
            }}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
          >
            Save
          </button>
          {showSave && (
            <div className="absolute right-0 top-9 z-50 w-64 rounded-xl border border-gray-700 bg-gray-900 p-3 shadow-xl">
              <p className="mb-2 text-xs font-semibold text-gray-300">Document title</p>
              <input
                autoFocus
                value={saveTitle}
                onChange={(e) => setSaveTitle(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleSave() }}
                placeholder="My document..."
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
              />
              <button
                onClick={handleSave}
                disabled={!saveTitle.trim()}
                className="mt-2 w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-40 transition-colors"
              >
                Save
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar