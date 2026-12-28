import useEditorStore from "../store/useEditorStore"

export function useExport() {
  const content = useEditorStore((s) => s.content)

  const exportMarkdown = (filename = "document.md") => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement("a")
    a.href     = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportHtml = (filename = "document.html") => {
    const blob = new Blob(
      [`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Document</title></head><body>${document.querySelector(".prose-preview")?.innerHTML ?? ""}</body></html>`],
      { type: "text/html;charset=utf-8" },
    )
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement("a")
    a.href     = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return { exportMarkdown, exportHtml }
}