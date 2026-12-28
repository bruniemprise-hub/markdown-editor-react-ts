import React from "react"
import CodeMirror from "@uiw/react-codemirror"
import { markdown } from "@codemirror/lang-markdown"
import { oneDark } from "@codemirror/theme-one-dark"
import useEditorStore from "../store/useEditorStore"

const Editor: React.FC = () => {
  const content    = useEditorStore((s) => s.content)
  const setContent = useEditorStore((s) => s.setContent)

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          ✏️ Editor
        </span>
      </div>
      <div className="flex-1 overflow-auto">
        <CodeMirror
          value={content}
          height="100%"
          extensions={[markdown()]}
          theme={oneDark}
          onChange={setContent}
          basicSetup={{
            lineNumbers:       true,
            highlightActiveLineGutter: true,
            foldGutter:        false,
            dropCursor:        true,
            allowMultipleSelections: false,
            indentOnInput:     true,
            syntaxHighlighting: true,
            bracketMatching:   true,
            closeBrackets:     true,
            autocompletion:    false,
            rectangularSelection: false,
            crosshairCursor:   false,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            closeBracketsKeymap: true,
            searchKeymap:      false,
          }}
          style={{ height: "100%", fontSize: "14px" }}
        />
      </div>
    </div>
  )
}

export default Editor