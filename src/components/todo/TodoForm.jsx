import React from 'react';

const TodoForm = ({ newTodo, setNewTodo, handleAddTodo }) => {
    return (
        <form onSubmit={handleAddTodo} className="add-todo-form">
            <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Add a new todo..."
                className="todo-input"
            />
            <button type="submit" className="add-button">
                <span>+</span>
            </button>
        </form>
    );
};

export default TodoForm;
