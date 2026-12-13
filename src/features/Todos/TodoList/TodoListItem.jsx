import { useState } from 'react';
import TextInputWithLabel from '../../../shared/TextInputWithLabel.jsx';
import { isValidTodoTitle } from '../../../utils/todoValidation';
import styles from './TodoListItem.module.css';

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);

  function handleEdit(event) {
    setWorkingTitle(event.target.value);
  }

  function handleCancel() {
    setWorkingTitle(todo.title);
    setIsEditing(false);
  }

  function handleUpdate(event) {
    if (!isEditing) return;
    event.preventDefault();
    onUpdateTodo({ ...todo, title: workingTitle });
    setIsEditing(false);
  }

  return (
    <li className={styles.item}>
      <form className={isEditing ? styles.editForm : undefined} onSubmit={handleUpdate} style={{ display: 'contents' }}>
        {isEditing ? (
          <TextInputWithLabel
            elementId={`todoTitle${todo.id}`}
            labelText="Edit Todo"
            value={workingTitle}
            onChange={handleEdit}
          />
        ) : (
          <>
            <input
              className={styles.checkbox}
              type="checkbox"
              id={`checkbox${todo.id}`}
              checked={todo.isCompleted}
              onChange={() => onCompleteTodo(todo.id)}
              aria-label={`Mark "${todo.title}" as complete`}
            />
            <span
              className={`${styles.title} ${todo.isCompleted ? styles.titleCompleted : ''}`}
              onClick={() => setIsEditing(true)}
            >
              {todo.title}
            </span>
          </>
        )}
        {isEditing && (
          <>
            <button className={styles.button} type="button" onClick={handleCancel}>
              Cancel
            </button>
            <button
              className={`${styles.button} ${styles.updateButton}`}
              type="button"
              onClick={handleUpdate}
              disabled={!isValidTodoTitle(workingTitle)}
            >
              Update
            </button>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;