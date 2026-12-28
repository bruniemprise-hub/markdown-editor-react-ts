import React, { useMemo } from "react"
import { marked } from "marked"
import useEditorStore from "../store/useEditorStore"

marked.setOptions({ gfm: true, breaks: true })

const Preview: React.FC = () => {
  const content = useEditorStore((s) => s.content)

  const html = useMemo(() => {
    const result = marked(content)
    return typeof result === "string" ? result : ""
  }, [content])

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center border-b border-gray-800 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          👁️ Preview
        </span>
      </div>
      <div className="flex-1 overflow-auto px-8 py-6">
        {content.trim() === "" ? (
          <div className="flex h-full items-center justify-center text-gray-600">
            <p>Nothing to preview yet. Start writing!</p>
          </div>
        ) : (
          <div
            className="prose-preview"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}
      </div>
    </div>
  )
}

export default Preview