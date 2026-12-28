import React from "react"
import useEditorStore from "../store/useEditorStore"

const StatusBar: React.FC = () => {
  const wordCount  = useEditorStore((s) => s.wordCount)
  const charCount  = useEditorStore((s) => s.charCount)
  const content    = useEditorStore((s) => s.content)
  const activeDocId = useEditorStore((s) => s.activeDocId)
  const savedDocs  = useEditorStore((s) => s.savedDocs)

  const lineCount = content.split("\n").length
  const activeDoc = savedDocs.find((d) => d.id === activeDocId)
  const readTime  = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <div className="flex flex-shrink-0 items-center justify-between border-t border-gray-800 bg-gray-950 px-4 py-1.5">
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <span>{wordCount} words</span>
        <span>{charCount} characters</span>
        <span>{lineCount} lines</span>
        <span>{readTime} min read</span>
      </div>
      <div className="text-xs text-gray-600">
        {activeDoc ? (
          <span className="text-green-500">● {activeDoc.title}</span>
        ) : (
          <span>Unsaved document</span>
        )}
      </div>
    </div>
  )
}

export default StatusBar