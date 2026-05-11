import * as React from "react"

type ToastInput = {
  title?: React.ReactNode
  description?: React.ReactNode
  variant?: "default" | "destructive"
}

type ToastItem = ToastInput & { id: string }

interface State {
  toasts: ToastItem[]
}

const listeners: Array<(state: State) => void> = []
let memoryState: State = { toasts: [] }

function setState(next: State) {
  memoryState = next
  listeners.forEach((l) => l(memoryState))
}

let count = 0
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

function toast(input: ToastInput) {
  const id = genId()
  const item: ToastItem = { ...input, id }
  setState({ toasts: [item, ...memoryState.toasts].slice(0, 3) })
  if (typeof window !== "undefined") {
    // eslint-disable-next-line no-console
    console.info("[toast]", input.title, input.description ?? "")
  }
  setTimeout(() => {
    setState({ toasts: memoryState.toasts.filter((t) => t.id !== id) })
  }, 4000)
  return { id, dismiss: () => setState({ toasts: memoryState.toasts.filter((t) => t.id !== id) }) }
}

function useToast() {
  const [state, setLocal] = React.useState<State>(memoryState)
  React.useEffect(() => {
    listeners.push(setLocal)
    return () => {
      const idx = listeners.indexOf(setLocal)
      if (idx > -1) listeners.splice(idx, 1)
    }
  }, [])
  return { ...state, toast, dismiss: (id?: string) => setState({ toasts: id ? memoryState.toasts.filter(t => t.id !== id) : [] }) }
}

export { useToast, toast }
