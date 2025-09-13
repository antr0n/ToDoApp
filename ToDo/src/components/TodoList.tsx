import type { TodoItem } from '../types/todo';

interface TodoListProps {
  todos: TodoItem[];
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
  onReorderTodos: (draggedId: number, droppedId: number) => void;
}

export function TodoList({ todos, onToggleTodo, onDeleteTodo, onReorderTodos }: TodoListProps) {
  const handleDragStart = (e: React.DragEvent<HTMLLIElement>, todo: TodoItem) => {
    e.dataTransfer.setData('text/plain', todo.id.toString());
    e.currentTarget.classList.add('dragging');
  };

  const handleDragEnd = (e: React.DragEvent<HTMLLIElement>) => {
    e.currentTarget.classList.remove('dragging');
  };

  const handleDragOver = (e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLIElement>) => {
    e.currentTarget.classList.remove('dragover');
  };

  const handleDrop = (e: React.DragEvent<HTMLLIElement>, droppedTodo: TodoItem) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const draggedId = Number(e.dataTransfer.getData('text/plain'));
    if (draggedId !== droppedTodo.id) {
      onReorderTodos(draggedId, droppedTodo.id);
    }
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`todo-item ${todo.completed ? 'completed' : ''}`}
          draggable="true"
          onDragStart={(e) => handleDragStart(e, todo)}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, todo)}
        >
          <div className="drag-handle">☰</div>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleTodo(todo.id)}
          />
          <span>{todo.text}</span>
          <button onClick={() => onDeleteTodo(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}