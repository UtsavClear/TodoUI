import React from 'react';

const Stats = ({ totalTodos, activeTodos, completedTodos }) => {
    const completionRate = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

    return (
        <div className="stats-grid">
            <div className="stat-card total fade-in">
                <div className="stat-icon pink">📊</div>
                <div className="stat-info">
                    <span className="stat-value">{totalTodos}</span>
                    <span className="stat-label">Total Tasks</span>
                </div>
            </div>
            <div className="stat-card active fade-in" style={{ animationDelay: '0.1s' }}>
                <div className="stat-icon blue">🕒</div>
                <div className="stat-info">
                    <span className="stat-value">{activeTodos}</span>
                    <span className="stat-label">In Progress</span>
                </div>
            </div>
            <div className="stat-card completed fade-in" style={{ animationDelay: '0.2s' }}>
                <div className="stat-icon green">✅</div>
                <div className="stat-info">
                    <span className="stat-value">{completedTodos}</span>
                    <span className="stat-label">Completed</span>
                </div>
            </div>
            <div className="stat-card progress-card fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="stat-progress-circle" style={{ '--progress': `${completionRate}%` }}>
                    <span className="progress-text">{completionRate}%</span>
                </div>
                <span className="stat-label">Overall Progress</span>
            </div>
        </div>
    );
};

export default Stats;
