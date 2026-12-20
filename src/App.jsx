
import { useState } from "react"
import "./App.css"

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Изучить React", completed: false },
    { id: 2, text: "Написать код", completed: false }
  ])

  const [input, setInput] = useState("")

  // Добавить задачу
  const addTodo = () => {
    if (input.trim() === "") return

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false
    }

    setTodos([...todos, newTodo])
    setInput("")
  }

  // Выполнить задачу
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }

  // Удалить задачу
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const doneCount = todos.filter((t) => t.completed).length

  return (
    <div className="app">
      <h1>Мой список дел</h1>

      <p className="stats">
        Выполнено: {doneCount} из {todos.length}
      </p>

      <div className="inputBox">
        <input
          type="text"
          placeholder="Напиши задачу..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addTodo}>Добавить</button>
      </div>

      <div className="todoList">
        {todos.map((todo) => (
          <div className="todo" key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              className={todo.completed ? "completed" : ""}
            >
              {todo.completed ? "✅" : "⬜"} {todo.text}
            </span>

            <button onClick={() => deleteTodo(todo.id)}>
              Удалить
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
