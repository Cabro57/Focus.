import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Check, Trash2, Archive, ArchiveRestore, Calendar, MapPin,
    ChevronDown, ChevronUp, Plus, X, Palette, Edit2, Save,
    Star, Heart, Zap, Flag, Bookmark, Moon, Sun
} from 'lucide-react'; // Monitor removed if not used
import { cn } from '../lib/utils';
import { format } from 'date-fns';

const COLORS = [
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Green', value: '#10B981' },
    { name: 'Orange', value: '#F59E0B' },
];

const ICONS = [
    { name: 'Star', component: Star },
    { name: 'Heart', component: Heart },
    { name: 'Zap', component: Zap },
    { name: 'Flag', component: Flag },
    { name: 'Bookmark', component: Bookmark },
    { name: 'Moon', component: Moon },
    { name: 'Sun', component: Sun },
];

export function TodoItem({
    todo,
    onToggle,
    onDelete,
    onUpdate,
    onToggleArchive,
    onAddSubtask,
    onToggleSubtask,
    onDeleteSubtask
}) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [subtaskInput, setSubtaskInput] = useState('');

    // Edit State
    const [editText, setEditText] = useState(todo.text);
    const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');
    const [editLocation, setEditLocation] = useState(todo.location || '');
    const [editColor, setEditColor] = useState(todo.color);
    const [editIcon, setEditIcon] = useState(todo.icon);

    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
        }
    }, [isEditing]);

    const handleSave = () => {
        onUpdate(todo.id, {
            text: editText,
            dueDate: editDueDate,
            location: editLocation,
            color: editColor,
            icon: editIcon
        });
        setIsEditing(false);
    };

    const handleSubtaskSubmit = (e) => {
        e.preventDefault();
        if (subtaskInput.trim()) {
            onAddSubtask(todo.id, subtaskInput);
            setSubtaskInput('');
        }
    };

    const SelectedIcon = ICONS.find(i => i.name === (isEditing ? editIcon : todo.icon))?.component;

    // Derived Visuals
    const borderColor = (isEditing ? editColor : todo.color) || 'rgba(255,255,255,0.1)';
    const glowColor = (isEditing ? editColor : todo.color) || 'transparent';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{
                opacity: todo.archived ? 0.5 : todo.completed ? 0.6 : 1, // Dim completed items
                y: 0,
                scale: todo.completed ? 0.98 : 1, // Slightly shrink completed items
                borderColor: borderColor,
                filter: todo.completed ? 'grayscale(0.8)' : 'grayscale(0)' // Desaturate completed items
            }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className={cn(
                "group relative rounded-2xl border bg-black/20 backdrop-blur-md overflow-hidden transition-all duration-300",
                "hover:shadow-lg hover:bg-black/30",
                !isEditing && "cursor-pointer", // Pointer cursor indicates interactivity
                isEditing && "ring-2 ring-white/20 scale-[1.02] z-20 bg-black/40"
            )}
            style={{
                boxShadow: `0 0 0 0 rgba(0,0,0,0), 0 0 20px -10px ${glowColor}40`
            }}
            onClick={(e) => {
                // Toggle completion on click, unless editing or clicking specific interactive elements
                if (!isEditing && !e.target.closest('button') && !e.target.closest('input')) {
                    onToggle(todo.id);
                }
            }}
        >
            <div className="p-3 flex items-start gap-3">
                {/* Visual Checkbox (Purely distinct, clicking card toggles it) */}
                <div
                    className={cn(
                        "mt-1 w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all duration-300",
                        todo.completed
                            ? "bg-primary border-primary text-black"
                            : "border-white/30 text-transparent"
                    )}
                >
                    <Check size={12} strokeWidth={4} />
                </div>

                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <div className="flex flex-col gap-3">
                            <input
                                ref={inputRef}
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                className="bg-transparent text-xl font-medium outline-none text-white w-full border-b border-white/10 pb-1 focus:border-white/40 transition-colors"
                                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                            />

                            {/* Edit Metadata */}
                            <div className="flex gap-2">
                                <div className="flex items-center gap-2 bg-white/5 rounded-lg px-2 py-1 border border-white/5">
                                    <Calendar size={12} className="text-white/40" />
                                    <input
                                        type="datetime-local"
                                        value={editDueDate}
                                        onChange={(e) => setEditDueDate(e.target.value)}
                                        className="bg-transparent text-xs text-white/70 outline-none [color-scheme:dark]"
                                    />
                                </div>
                                <div className="flex items-center gap-2 bg-white/5 rounded-lg px-2 py-1 border border-white/5 flex-1">
                                    <MapPin size={12} className="text-white/40" />
                                    <input
                                        value={editLocation}
                                        onChange={(e) => setEditLocation(e.target.value)}
                                        placeholder="Location..."
                                        className="bg-transparent text-xs text-white/70 outline-none w-full"
                                    />
                                </div>
                            </div>

                            {/* Edit Visuals */}
                            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/5">
                                <div className="flex gap-1">
                                    {COLORS.map(c => (
                                        <button
                                            key={c.name}
                                            onClick={() => setEditColor(c.value === editColor ? null : c.value)}
                                            className={cn("w-4 h-4 rounded-full transition-transform", editColor === c.value && "scale-125 ring-1 ring-white")}
                                            style={{ backgroundColor: c.value }}
                                        />
                                    ))}
                                </div>
                                <div className="w-px h-4 bg-white/10" />
                                <div className="flex gap-1">
                                    {ICONS.map(i => {
                                        const IconC = i.component;
                                        return (
                                            <button
                                                key={i.name}
                                                onClick={() => setEditIcon(i.name === editIcon ? null : i.name)}
                                                className={cn("p-1 rounded hover:bg-white/10 transition-colors", editIcon === i.name && "bg-white/20 text-white")}
                                            >
                                                <IconC size={12} />
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <span className={cn(
                                    "text-lg transition-all duration-300 break-words",
                                    todo.completed ? "text-white/20 line-through" : "text-white/90"
                                )}>
                                    {todo.text}
                                </span>
                                {todo.icon && (
                                    <motion.div
                                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                                        className="text-white/50"
                                        style={{ color: todo.color }}
                                    >
                                        {(() => {
                                            const I = ICONS.find(i => i.name === todo.icon)?.component;
                                            return I ? <I size={16} /> : null;
                                        })()}
                                    </motion.div>
                                )}
                            </div>

                            {(todo.dueDate || todo.location) && (
                                <div className="flex items-center gap-3 text-xs text-white/40">
                                    {todo.dueDate && (
                                        <span className="flex items-center gap-1">
                                            <Calendar size={10} />
                                            {new Date(todo.dueDate).toLocaleString()}
                                        </span>
                                    )}
                                    {todo.location && (
                                        <span className="flex items-center gap-1">
                                            <MapPin size={10} />
                                            {todo.location}
                                        </span>
                                    )}
                                </div>
                            )}

                            {/* Subtasks Progress */}
                            {todo.subtasks?.length > 0 && (
                                <div className="flex items-center gap-2 mt-1">
                                    <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden max-w-[100px]">
                                        <div
                                            className="h-full bg-primary/50"
                                            style={{ width: `${(todo.subtasks.filter(s => s.completed).length / todo.subtasks.length) * 100}%` }}
                                        />
                                    </div>
                                    <span className="text-[10px] text-white/30">
                                        {todo.subtasks.filter(s => s.completed).length}/{todo.subtasks.length}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex flex-row items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {isEditing ? (
                        <button onClick={(e) => { e.stopPropagation(); handleSave(); }} className="p-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg transition-colors">
                            <Save size={16} />
                        </button>
                    ) : (
                        <button onClick={(e) => {
                            e.stopPropagation();
                            setIsEditing(true);
                            setEditText(todo.text); // Reset edits on open
                        }} className="p-2 hover:bg-white/10 text-white/40 hover:text-white rounded-lg transition-colors">
                            <Edit2 size={16} />
                        </button>
                    )}

                    <button onClick={(e) => { e.stopPropagation(); onToggleArchive(todo.id); }} className="p-2 hover:bg-white/10 text-white/40 hover:text-white rounded-lg transition-colors">
                        {todo.archived ? <ArchiveRestore size={16} /> : <Archive size={16} />}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); onDelete(todo.id); }} className="p-2 hover:bg-red-500/20 text-white/40 hover:text-red-400 rounded-lg transition-colors">
                        <Trash2 size={16} />
                    </button>

                    <button
                        onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
                        className={cn("p-2 hover:bg-white/10 text-white/40 hover:text-white rounded-lg transition-colors ml-1", isExpanded && "bg-white/10 text-white")}
                    >
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                </div>
            </div>

            {/* Subtasks Section */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-black/20 border-t border-white/5"
                        onClick={(e) => e.stopPropagation()} // Stop subtask area click from toggling completion
                    >
                        <div className="p-4 pl-14 pt-2">
                            <div className="space-y-2 mb-3">
                                {todo.subtasks?.map(subtask => (
                                    <div key={subtask.id} className="flex items-center gap-3 group/sub">
                                        <button
                                            onClick={() => onToggleSubtask(todo.id, subtask.id)}
                                            className={cn(
                                                "w-4 h-4 rounded border flex items-center justify-center transition-colors",
                                                subtask.completed ? "bg-white/40 border-transparent text-black" : "border-white/20 hover:border-white/40"
                                            )}
                                        >
                                            {subtask.completed && <Check size={10} strokeWidth={4} />}
                                        </button>
                                        <span className={cn("text-sm flex-1", subtask.completed ? "text-white/20 line-through" : "text-white/70")}>
                                            {subtask.text}
                                        </span>
                                        <button
                                            onClick={() => onDeleteSubtask(todo.id, subtask.id)}
                                            className="opacity-0 group-hover/sub:opacity-100 text-white/20 hover:text-red-400 transition-colors"
                                        >
                                            <X size={12} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={handleSubtaskSubmit} className="flex items-center gap-2">
                                <Plus size={14} className="text-white/40" />
                                <input
                                    value={subtaskInput}
                                    onChange={(e) => setSubtaskInput(e.target.value)}
                                    placeholder="Add subtask..."
                                    className="bg-transparent text-sm text-white/60 placeholder-white/20 outline-none flex-1"
                                />
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
