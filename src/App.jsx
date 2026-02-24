import { useState, useEffect } from 'react';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { Archive, ArchiveRestore } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('avant-garde-todos');
    if (saved) return JSON.parse(saved);
    return [];
  });

  const [showArchived, setShowArchived] = useState(false);

  useEffect(() => {
    localStorage.setItem('avant-garde-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = ({ text, dueDate, location, color, icon }) => {
    setTodos([
      {
        id: Date.now(),
        text,
        completed: false,
        archived: false,
        dueDate,
        location,
        color, // Hex code or tailwind class
        icon,  // String name of icon
        subtasks: []
      },
      ...todos
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = (id, updates) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  const toggleArchive = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, archived: !todo.archived } : todo
    ));
  };

  const addSubtask = (todoId, text) => {
    setTodos(todos.map(todo => {
      if (todo.id === todoId) {
        return {
          ...todo,
          subtasks: [...(todo.subtasks || []), { id: Date.now(), text, completed: false }]
        };
      }
      return todo;
    }));
  };

  const toggleSubtask = (todoId, subtaskId) => {
    setTodos(todos.map(todo => {
      if (todo.id === todoId) {
        return {
          ...todo,
          subtasks: todo.subtasks?.map(sub =>
            sub.id === subtaskId ? { ...sub, completed: !sub.completed } : sub
          )
        };
      }
      return todo;
    }));
  };

  const deleteSubtask = (todoId, subtaskId) => {
    setTodos(todos.map(todo => {
      if (todo.id === todoId) {
        return {
          ...todo,
          subtasks: todo.subtasks?.filter(sub => sub.id !== subtaskId)
        };
      }
      return todo;
    }));
  };

  // Filter todos based on archive view
  const visibleTodos = todos.filter(t => showArchived ? t.archived : !t.archived);

  return (
    <div className="relative min-h-screen bg-background text-textMain py-24 px-4 overflow-hidden selection:bg-primary/30">

      {/* Animated Mesh Gradient Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/30 rounded-full blur-[120px] mix-blend-screen animate-blob" />
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-2000" />
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-purple-900/40 rounded-full blur-[130px] mix-blend-screen animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10 container mx-auto max-w-3xl">
        <header className="mb-20 text-center">
          <h1 className="text-7xl font-bold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-2xl">
            Focus.
          </h1>
          <p className="text-white/40 text-xl tracking-widest font-light uppercase">
            Minimalist Task Manager
          </p>
        </header>

        <TodoInput onAdd={addTodo} />

        <div className="flex justify-end mb-4 px-2">
          <button
            onClick={() => setShowArchived(!showArchived)}
            className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors uppercase tracking-widest font-bold"
          >
            {showArchived ? (
              <>
                <ArchiveRestore size={14} />
                View Active
              </>
            ) : (
              <>
                <Archive size={14} />
                View Archived
              </>
            )}
          </button>
        </div>

        <div className="backdrop-blur-sm bg-black/10 rounded-3xl p-6 border border-white/5 relative">
          <h3 className="absolute top-[-15px] left-6 text-xs font-bold tracking-widest text-white/20 bg-[#050505] px-2 uppercase">
            {showArchived ? 'Archived Tasks' : 'Active Tasks'}
          </h3>
          <TodoList
            todos={visibleTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
            onToggleArchive={toggleArchive}
            onAddSubtask={addSubtask}
            onToggleSubtask={toggleSubtask}
            onDeleteSubtask={deleteSubtask}
          />
        </div>

        <footer className="mt-20 text-center text-white/20 text-sm">
          Designed with <span className="text-primary">✦</span> Avant-Garde
        </footer>
      </div>
    </div>
  );
}

export default App;
