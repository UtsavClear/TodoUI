import React from 'react';

const TodoDetailsModal = ({ showModal, selectedTodo, closeDetails }) => {
    if (!showModal || !selectedTodo) return null;

    return (
        <div className="modal-overlay" onClick={closeDetails}>
            <div className="details-card glassmorphism slide-up" onClick={(e) => e.stopPropagation()}>
                <header className="details-header">
                    <span className="task-id-badge">Task #{selectedTodo.id}</span>
                    <div className="details-icon-container">
                        <div className="details-icon">📋</div>
                    </div>
                    <h2 className="details-title">Task Details</h2>
                </header>

                <div className="details-content">
                    <div className="details-section">
                        <label className="details-label">DESCRIPTION</label>
                        <div className="description-box">
                            <p>{selectedTodo.todo}</p>
                        </div>
                    </div>

                    <div className="details-grid">
                        <div className="details-info-item">
                            <label className="details-label">STATUS</label>
                            <span className={`status-pill ${selectedTodo.completed ? 'completed' : 'pending'}`}>
                                <span className="dot"></span>
                                {selectedTodo.completed ? 'Completed' : 'Pending'}
                            </span>
                        </div>

                        <div className="details-info-item">
                            <label className="details-label">ASSIGNED TO</label>
                            <span className="user-badge">@user{selectedTodo.userId}</span>
                        </div>

                        <div className="details-info-item">
                            <label className="details-label">TASK ID</label>
                            <span className="task-id-value">#{selectedTodo.id}</span>
                        </div>
                    </div>

                    <div className="decorative-dots">
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TodoDetailsModal;
