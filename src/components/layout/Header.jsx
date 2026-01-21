import React from 'react';

const Header = ({ theme, toggleTheme }) => {
    return (
        <header className="todo-header">
            <div className="header-top">
                <div className="brand">
                    <span className="brand-icon">⚡</span>
                    <h1 className="gradient-text">TaskMaster</h1>
                </div>
                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                >
                    <div className={`theme-toggle-track ${theme}`}>
                        <div className="theme-toggle-thumb">
                            {theme === 'light' ? '☀️' : '🌙'}
                        </div>
                    </div>
                </button>
            </div>
            <p className="subtitle">Efficiency is doing things right; effectiveness is doing the right things.</p>
        </header>
    );
};

export default Header;
