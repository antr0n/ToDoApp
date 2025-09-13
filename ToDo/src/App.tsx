import { useState } from 'react'
import type { TodoItem } from './types/todo'
import { TodoList } from './components/TodoList'
import { TodoForm } from './components/TodoForm'
import './App.css'

function App() {
  const [todos, setTodos] = useState<TodoItem[]>([])

  const addTodo = (text: string) => {
    const newTodo: TodoItem = {
      id: Date.now(),
      text,
      completed: false,
      order: todos.length
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const reorderTodos = (draggedId: number, droppedId: number) => {
    const draggedIndex = todos.findIndex(t => t.id === draggedId);
    const droppedIndex = todos.findIndex(t => t.id === droppedId);

    const newTodos = [...todos];
    const [draggedTodo] = newTodos.splice(draggedIndex, 1);
    newTodos.splice(droppedIndex, 0, draggedTodo);

    // Update order for all todos
    const updatedTodos = newTodos.map((todo, index) => ({
      ...todo,
      order: index
    }));

    setTodos(updatedTodos);
  }

  return (
    <div className="app">
      <h1>Todo App</h1>
      <TodoForm onAddTodo={addTodo} />
      <TodoList
        todos={todos}
        onToggleTodo={toggleTodo}
        onDeleteTodo={deleteTodo}
        onReorderTodos={reorderTodos}
      />
    </div>
  )
}

export default App
