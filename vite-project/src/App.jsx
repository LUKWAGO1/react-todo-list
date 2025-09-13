import { useEffect, useState } from 'react'
import './App.css'

const LOCAL_STORAGE_KEY = 'react-to do-list.items'

function App() {
  const [items, setItems] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (stored) setItems(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function addItem(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setItems((prev) => [...prev, { id: Date.now(), text: trimmed, complete: false }])
    setText('')
  }

  function toggle(id) {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, complete: !it.complete } : it)))
  }

  function remove(id) {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }

  return (
    <div id="app-root">
      <h1>Todo List</h1>

      <form onSubmit={addItem} className="todo-form">
        <input
          aria-label="Add todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {items.length === 0 && <li className="empty">No items yet</li>}
        {items.map((it) => (
          <li key={it.id} className={it.complete ? 'complete' : ''}>
            <label>
              <input type="checkbox" checked={it.complete} onChange={() => toggle(it.id)} />
              <span className="text">{it.text}</span>
            </label>
            <button className="delete" onClick={() => remove(it.id)} aria-label={`Delete ${it.text}`}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
