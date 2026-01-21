import React from 'react';

const TodoTable = ({
    filteredTodos,
    editingId,
    editText,
    setEditText,
    handleSaveEdit,
    handleCancelEdit,
    handleToggleTodo,
    handleStartEdit,
    handleDeleteTodo,
    handleViewDetails
}) => {
    return (
        <div className="todo-table-wrapper">
            <div className="todo-list-header">
                <div className="header-cell id-col">ID</div>
                <div className="header-cell todo-col">Task</div>
                <div className="header-cell status-col" style={{ textAlign: 'center' }}>Status</div>
                <div className="header-cell user-col" style={{ textAlign: 'center' }}>User ID</div>
                <div className="header-cell actions-col" style={{ textAlign: 'right' }}>Action</div>
            </div>
            <div className="todo-list-body">
                {filteredTodos.map((todo) => (
                    <div key={todo.id} className={`todo-row ${todo.completed ? 'completed-row' : ''}`}>
                        <div className="todo-cell id-col">{todo.id}</div>
                        <div className="todo-cell todo-col">
                            {editingId === todo.id ? (
                                <div className="edit-mode-table">
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        className="edit-input-table"
                                        autoFocus
                                    />
                                </div>
                            ) : (
                                <span className="todo-text-table">{todo.todo}</span>
                            )}
                        </div>
                        <div className="todo-cell status-col">
                            <span className="status-icon" title={todo.completed ? 'Completed' : 'Active'}>
                                {todo.completed ? '✅' : '❌'}
                            </span>
                        </div>
                        <div className="todo-cell user-col">{todo.userId}</div>
                        <div className="todo-cell actions-col">
                            {editingId === todo.id ? (
                                <div className="action-buttons-table">
                                    <button onClick={() => handleSaveEdit(todo.id)} className="save-btn-table" title="Save">✓</button>
                                    <button onClick={handleCancelEdit} className="cancel-btn-table" title="Cancel">✕</button>
                                </div>
                            ) : (
                                <div className="action-buttons-table">
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            checked={todo.completed}
                                            onChange={() => handleToggleTodo(todo.id)}
                                        />
                                        <span className="slider round"></span>
                                    </label>
                                    <button onClick={() => handleStartEdit(todo)} className="edit-btn-table" title="Edit">✎</button>
                                    <button onClick={() => handleViewDetails(todo)} className="view-btn-table" title="View Details">👁️</button>
                                    <button onClick={() => handleDeleteTodo(todo.id)} className="delete-btn-table" title="Delete">🗑</button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TodoTable;
