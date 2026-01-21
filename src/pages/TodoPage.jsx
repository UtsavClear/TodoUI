import React from 'react';
import Header from '../components/layout/Header';
import Stats from '../components/todo/Stats';
import TodoForm from '../components/todo/TodoForm';
import SearchBar from '../components/todo/SearchBar';
import Filters from '../components/todo/Filters';
import TodoTable from '../components/todo/TodoTable';
import Pagination from '../components/todo/Pagination';
import TodoDetailsModal from '../components/todo/TodoDetailsModal';
import { useTodos } from '../hooks/useTodos';

const TodoPage = ({ theme, toggleTheme }) => {
    const {
        loading,
        error,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        newTodo,
        setNewTodo,
        editingId,
        editText,
        setEditText,
        filteredTodos,
        selectedTodo,
        showModal,
        fetchTodos,
        handleAddTodo,
        handleToggleTodo,
        handleDeleteTodo,
        handleStartEdit,
        handleSaveEdit,
        handleCancelEdit,
        handleViewDetails,
        closeDetails,
        activeTodos,
        currentPage,
        setCurrentPage,
        itemsPerPage
    } = useTodos();

    // Pagination Logic
    const indexOfLastTodo = currentPage * itemsPerPage;
    const indexOfFirstTodo = indexOfLastTodo - itemsPerPage;
    const currentTodos = filteredTodos.slice(indexOfFirstTodo, indexOfLastTodo);
    const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    if (loading) {
        return (
            <div className="app-container">
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading todos...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="app-container">
                <div className="error-container">
                    <h2>⚠️ Error</h2>
                    <p>{error}</p>
                    <button onClick={fetchTodos} className="retry-button">
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="app-container">
            <div className="todo-card glassmorphism">
                <Header theme={theme} toggleTheme={toggleTheme} />

                <Stats
                    totalTodos={totalTodos}
                    activeTodos={activeTodos}
                    completedTodos={completedTodos}
                />

                <TodoForm
                    newTodo={newTodo}
                    setNewTodo={setNewTodo}
                    handleAddTodo={handleAddTodo}
                />

                <SearchBar
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />

                <Filters
                    filter={filter}
                    setFilter={setFilter}
                />

                <div className="todo-table-container">
                    {filteredTodos.length === 0 ? (
                        <div className="empty-state">
                            <p>No todos found</p>
                        </div>
                    ) : (
                        <>
                            <TodoTable
                                filteredTodos={currentTodos}
                                editingId={editingId}
                                editText={editText}
                                setEditText={setEditText}
                                handleSaveEdit={handleSaveEdit}
                                handleCancelEdit={handleCancelEdit}
                                handleToggleTodo={handleToggleTodo}
                                handleStartEdit={handleStartEdit}
                                handleDeleteTodo={handleDeleteTodo}
                                handleViewDetails={handleViewDetails}
                            />
                            {totalPages > 1 && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    paginate={paginate}
                                />
                            )}
                        </>
                    )}
                </div>
            </div>

            <TodoDetailsModal
                showModal={showModal}
                selectedTodo={selectedTodo}
                closeDetails={closeDetails}
            />
        </div>
    );
};

export default TodoPage;
