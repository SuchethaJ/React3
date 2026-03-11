import { useReducer, useState } from 'react'

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      if (!action.text.trim()) {
        return state
      }

      return [
        ...state,
        {
          id: crypto.randomUUID(),
          text: action.text,
          completed: false,
        },
      ]
    case 'DELETE_TODO':
      return state.filter((todo) => todo.id !== action.id)
    case 'TOGGLE_TODO':
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, completed: !todo.completed } : todo,
      )
    default:
      return state
  }
}

function TodoListReducer() {
  const [todoText, setTodoText] = useState('')
  const [todos, dispatch] = useReducer(reducer, [])

  const handleAddTodo = (event) => {
    event.preventDefault()
    dispatch({ type: 'ADD_TODO', text: todoText })
    setTodoText('')
  }

  return (
    <section className="demo-card">
      <h2>4. Todo List using useReducer</h2>
      <p>Reducer actions: <code>ADD_TODO</code>, <code>DELETE_TODO</code>, <code>TOGGLE_TODO</code>.</p>

      <form className="demo-row" onSubmit={handleAddTodo}>
        <input
          type="text"
          placeholder="Add a todo"
          value={todoText}
          onChange={(event) => setTodoText(event.target.value)}
        />
        <button type="submit">Add Todo</button>
      </form>

      <div className="demo-stack">
        {todos.length === 0 ? (
          <p className="muted-text">No todos yet.</p>
        ) : (
          todos.map((todo) => (
            <div key={todo.id} className="list-row">
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch({ type: 'TOGGLE_TODO', id: todo.id })}
                />
                <span className={todo.completed ? 'todo-text completed' : 'todo-text'}>
                  {todo.text}
                </span>
              </label>
              <button onClick={() => dispatch({ type: 'DELETE_TODO', id: todo.id })}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

export default TodoListReducer
