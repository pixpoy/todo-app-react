import { useState } from 'react'
import { Header } from './components/Header'
import { TodoInput } from './components/TodoInput'
import { FilterControls } from './components/FilterControls'
import { TodoList } from './components/TodoList'
import { ConfirmDialog } from './components/ConfirmDialog'
import { useTodos } from './hooks/useTodos'
import { motion } from 'framer-motion'

function App() {
  const {
    todos,
    filter,
    searchTerm,
    activeTodosCount,
    completedTodosCount,
    dispatch
  } = useTodos()

  const [showClearDialog, setShowClearDialog] = useState(false)
  const [todoToDelete, setTodoToDelete] = useState(null)

  const handleAddTodo = (todoData) => {
    dispatch({ type: 'ADD_TODO', payload: todoData })
  }

  const handleToggleTodo = (id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id })
  }

  const handleDeleteTodo = (id) => {
    const todo = todos.find((item) => item.id === id)
    if (todo) setTodoToDelete(todo)
  }

  const confirmDeleteTodo = () => {
    if (todoToDelete) {
      dispatch({ type: 'DELETE_TODO', payload: todoToDelete.id })
    }
    setTodoToDelete(null)
  }

  const handleUpdateTodo = (id, updates) => {
    dispatch({ type: 'UPDATE_TODO', payload: { id, updates } })
  }

  const handleFilterChange = (newFilter) => {
    dispatch({ type: 'SET_FILTER', payload: newFilter })
  }

  const handleSearchChange = (searchTerm) => {
    dispatch({ type: 'SET_SEARCH', payload: searchTerm })
  }

  const handleClearCompleted = () => {
    if (completedTodosCount > 0) {
      setShowClearDialog(true)
    }
  }

  const confirmClearCompleted = () => {
    dispatch({ type: 'CLEAR_COMPLETED' })
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container mx-auto max-w-4xl px-4 py-8"
      >
        <Header 
          activeTodosCount={activeTodosCount}
          completedTodosCount={completedTodosCount}
        />
        
        <TodoInput onAddTodo={handleAddTodo} />
        
        <FilterControls
          filter={filter}
          onFilterChange={handleFilterChange}
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          onClearCompleted={handleClearCompleted}
          completedCount={completedTodosCount}
        />
        
        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
          onUpdate={handleUpdateTodo}
        />

        <ConfirmDialog
          open={showClearDialog}
          onOpenChange={setShowClearDialog}
          title="Clear Completed Tasks"
          description={`Are you sure you want to delete all ${completedTodosCount} completed tasks? This action cannot be undone.`}
          onConfirm={confirmClearCompleted}
          confirmText="Clear All"
          variant="destructive"
        />

        <ConfirmDialog
          open={Boolean(todoToDelete)}
          onOpenChange={(open) => {
            if (!open) setTodoToDelete(null)
          }}
          title="Delete Task"
          description={
            todoToDelete
              ? `Are you sure you want to delete "${todoToDelete.text}"?`
              : 'Are you sure you want to delete this task?'
          }
          onConfirm={confirmDeleteTodo}
          confirmText="Delete"
          variant="destructive"
        />
      </motion.div>
    </div>
  )
}

export default App