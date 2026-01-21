import { useState, useEffect } from 'react';

export const useTodos = () => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
    const [searchQuery, setSearchQuery] = useState('');
    const [newTodo, setNewTodo] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');
    const [selectedTodo, setSelectedTodo] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Reset to page 1 when filter or search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [filter, searchQuery]);

    // Fetch todos from DummyJSON API
    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch('https://dummyjson.com/todos');
            if (!response.ok) throw new Error('Failed to fetch todos');
            const data = await response.json();
            setTodos(data.todos);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Filter and search todos
    const filteredTodos = todos.filter(todo => {
        const matchesFilter =
            filter === 'all' ? true :
                filter === 'active' ? !todo.completed :
                    filter === 'completed' ? todo.completed : true;

        const matchesSearch = todo.todo.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    // Add new todo
    const handleAddTodo = (e) => {
        e.preventDefault();
        if (!newTodo.trim()) return;

        const newTodoItem = {
            id: Date.now(),
            todo: newTodo,
            completed: false,
            userId: 1
        };

        setTodos([newTodoItem, ...todos]);
        setNewTodo('');
    };

    // Toggle todo completion
    const handleToggleTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    // Delete todo
    const handleDeleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    // Start editing
    const handleStartEdit = (todo) => {
        setEditingId(todo.id);
        setEditText(todo.todo);
    };

    // Save edit
    const handleSaveEdit = (id) => {
        if (!editText.trim()) return;
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, todo: editText } : todo
        ));
        setEditingId(null);
        setEditText('');
    };

    // Cancel edit
    const handleCancelEdit = () => {
        setEditingId(null);
        setEditText('');
    };

    // View Details
    const handleViewDetails = (todo) => {
        setSelectedTodo(todo);
        setShowModal(true);
    };

    const closeDetails = () => {
        setShowModal(false);
        setSelectedTodo(null);
    };

    // Stats
    const totalTodos = todos.length;
    const completedTodos = todos.filter(t => t.completed).length;
    const activeTodos = totalTodos - completedTodos;

    return {
        todos,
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
    };
};
