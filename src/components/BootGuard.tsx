import { Component, useEffect, type ErrorInfo, type ReactNode } from "react"

export function DeskReady({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.setAttribute("data-desk-ready", "1")
  }, [])
  return children
}

type BoundaryState = { error: Error | null }

export class DeskErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Desk crashed", error, info.componentStack)
    document.documentElement.setAttribute("data-desk-ready", "1")
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    return (
      <div style={{ padding: "2rem", font: "16px/1.45 system-ui, sans-serif", color: "#26251e" }}>
        <p style={{ margin: "0 0 0.75rem" }}>Anointed Staff could not start the desk. Close this window and open the app again.</p>
        <pre style={{ margin: 0, whiteSpace: "pre-wrap", font: "13px/1.4 ui-monospace, monospace", color: "#5c564c" }}>
          {error.message}
          {error.stack ? `\n\n${error.stack}` : ""}
        </pre>
      </div>
    )
  }
}
