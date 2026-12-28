import React from "react"
import Navbar    from "./components/Navbar"
import Editor    from "./components/Editor"
import Preview   from "./components/Preview"
import StatusBar from "./components/StatusBar"
import useEditorStore from "./store/useEditorStore"

const App: React.FC = () => {
  const viewMode = useEditorStore((s) => s.viewMode)

  return (
    <div className="flex h-screen flex-col bg-gray-950 overflow-hidden">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Editor panel */}
        {(viewMode === "editor" || viewMode === "split") && (
          <div
            className={`flex flex-col overflow-hidden border-r border-gray-800 ${
              viewMode === "split" ? "w-1/2" : "w-full"
            }`}
          >
            <Editor />
          </div>
        )}

        {/* Preview panel */}
        {(viewMode === "preview" || viewMode === "split") && (
          <div
            className={`flex flex-col overflow-hidden ${
              viewMode === "split" ? "w-1/2" : "w-full"
            }`}
          >
            <Preview />
          </div>
        )}
      </div>

      <StatusBar />
    </div>
  )
}

export default App