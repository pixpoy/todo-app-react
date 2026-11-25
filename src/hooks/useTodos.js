import { useReducer, useEffect } from 'react'

const STORAGE_KEY = 'todo-app'

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'SET_TODOS':
      return { ...state, todos: action.payload }
    
    case 'ADD_TODO': {
      const randomId =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`
      const newTodo = {
        id: randomId,
        text: action.payload.text,
        completed: false,
        priority: action.payload.priority || 'medium',
        dueDate: action.payload.dueDate || null,
        createdAt: new Date().toISOString()
      }
      return { ...state, todos: [...state.todos, newTodo] }
    }
    
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      }
    
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      }
    
    case 'UPDATE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, ...action.payload.updates }
            : todo
        )
      }
    
    case 'REORDER_TODOS':
      return { ...state, todos: action.payload }
    
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      }
    
    case 'SET_FILTER':
      return { ...state, filter: action.payload }
    
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload }
    
    default:
      return state
  }
}

const initialState = {
  todos: [],
  filter: 'all', // 'all', 'active', 'completed'
  searchTerm: ''
}

const getInitialState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return initialState

    const data = JSON.parse(saved)
    if (!Array.isArray(data.todos)) return initialState

    const todos = data.todos
      .filter((todo) => todo && typeof todo.text === 'string')
      .map((todo) => ({
        id: String(todo.id || `${Date.now()}-${Math.random()}`),
        text: todo.text,
        completed: Boolean(todo.completed),
        priority: ['low', 'medium', 'high'].includes(todo.priority)
          ? todo.priority
          : 'medium',
        dueDate: todo.dueDate || null,
        createdAt: todo.createdAt || new Date().toISOString()
      }))

    return { ...initialState, todos }
  } catch (error) {
    console.error('Failed to load todos from localStorage:', error)
    return initialState
  }
}

export const useTodos = () => {
  const [state, dispatch] = useReducer(todoReducer, undefined, getInitialState)

  // Save todos to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ todos: state.todos }))
    } catch (error) {
      console.error('Failed to save todos to localStorage:', error)
    }
  }, [state.todos])

  // Filter todos based on current filter and search term
  const filteredTodos = state.todos.filter(todo => {
    const matchesFilter = 
      state.filter === 'all' ||
      (state.filter === 'active' && !todo.completed) ||
      (state.filter === 'completed' && todo.completed)
    
    const query = state.searchTerm.trim().toLowerCase()
    const matchesSearch =
      query === '' ||
      String(todo.text || '').toLowerCase().includes(query)
    
    return matchesFilter && matchesSearch
  })

  const activeTodosCount = state.todos.filter(todo => !todo.completed).length
  const completedTodosCount = state.todos.filter(todo => todo.completed).length

  return {
    todos: filteredTodos,
    allTodos: state.todos,
    filter: state.filter,
    searchTerm: state.searchTerm,
    activeTodosCount,
    completedTodosCount,
    dispatch
  }
}