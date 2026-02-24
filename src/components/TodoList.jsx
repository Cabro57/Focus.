import { motion, AnimatePresence } from 'framer-motion';
import { TodoItem } from './TodoItem';

export function TodoList({ todos, ...props }) {
    if (todos.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20 text-white/20 italic tracking-widest font-light"
            >
                No tasks found. Time to focus.
            </motion.div>
        );
    }

    // Sort: Active first, then Completed
    const sortedTodos = [...todos].sort((a, b) => Number(a.completed) - Number(b.completed));

    return (
        <div className="space-y-4 relative">
            <AnimatePresence mode="popLayout">
                {sortedTodos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        {...props}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
