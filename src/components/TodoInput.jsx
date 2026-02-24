import { useState } from 'react';
import { Plus, Calendar, MapPin, X, Palette, Star, Heart, Zap, Flag, Bookmark, Moon, Sun, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

// Constants for Pickers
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

export function TodoInput({ onAdd }) {
    const [text, setText] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [location, setLocation] = useState('');
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedIcon, setSelectedIcon] = useState(null);

    const [focused, setFocused] = useState(false);
    const [showMetadata, setShowMetadata] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd({
                text,
                dueDate,
                location,
                color: selectedColor,
                icon: selectedIcon
            });
            // Reset State
            setText('');
            setDueDate('');
            setLocation('');
            setSelectedColor(null);
            setSelectedIcon(null);
            setShowMetadata(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto mb-10 relative z-10">
            <form onSubmit={handleSubmit}>
                <div
                    className={cn(
                        "relative flex flex-col rounded-3xl transition-all duration-500 ease-out border overflow-hidden",
                        focused || showMetadata
                            ? "bg-white/10 border-white/30 shadow-[0_0_50px_-10px_rgba(139,92,246,0.3)] backdrop-blur-2xl"
                            : "bg-white/5 border-white/10 hover:border-white/20 backdrop-blur-xl"
                    )}
                >
                    <div className="flex items-center p-3 pl-6">
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            placeholder="Create a new task..."
                            className="flex-1 bg-transparent outline-none text-textMain placeholder-white/30 text-xl font-light tracking-wide selection:bg-primary/30 py-2"
                        />

                        <div className="flex items-center gap-2 pr-2">
                            <button
                                type="button"
                                onClick={() => setShowMetadata(!showMetadata)}
                                className={cn(
                                    "p-2 rounded-xl transition-all duration-300",
                                    showMetadata || selectedColor || selectedIcon ? "bg-white/20 text-white" : "text-white/40 hover:text-white hover:bg-white/10"
                                )}
                            >
                                {showMetadata ? <X size={20} /> : <Palette size={20} />}
                            </button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.9 }}
                                type="submit"
                                className="bg-white text-black p-3 rounded-xl hover:bg-white/90 transition-colors shadow-lg shadow-white/10 ml-2"
                            >
                                <Plus size={24} strokeWidth={3} />
                            </motion.button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {showMetadata && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="border-t border-white/10"
                            >
                                <div className="flex flex-col gap-4 p-4 pl-6">
                                    {/* Meta Inputs */}
                                    <div className="flex gap-4">
                                        <div className="flex-1 flex items-center gap-3 bg-black/20 rounded-xl p-2 px-3 border border-white/5 focus-within:border-white/20 transition-colors">
                                            <Calendar size={16} className="text-white/40" />
                                            <input
                                                type="datetime-local"
                                                value={dueDate}
                                                onChange={(e) => setDueDate(e.target.value)}
                                                className="bg-transparent outline-none text-white/80 text-sm w-full [color-scheme:dark]"
                                            />
                                        </div>

                                        <div className="flex-1 flex items-center gap-3 bg-black/20 rounded-xl p-2 px-3 border border-white/5 focus-within:border-white/20 transition-colors">
                                            <MapPin size={16} className="text-white/40" />
                                            <input
                                                type="text"
                                                value={location}
                                                onChange={(e) => setLocation(e.target.value)}
                                                placeholder="Add location..."
                                                className="bg-transparent outline-none text-white/80 text-sm w-full placeholder-white/30"
                                            />
                                        </div>
                                    </div>

                                    {/* Color Picker */}
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-white/40 uppercase tracking-widest font-bold">Color</span>
                                        <div className="flex gap-2">
                                            {COLORS.map((color) => (
                                                <button
                                                    key={color.name}
                                                    type="button"
                                                    onClick={() => setSelectedColor(color.value === selectedColor ? null : color.value)}
                                                    className={cn(
                                                        "w-6 h-6 rounded-full border-2 transition-all duration-300",
                                                        selectedColor === color.value ? "scale-110 border-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" : "border-transparent opacity-50 hover:opacity-100"
                                                    )}
                                                    style={{ backgroundColor: color.value }}
                                                    title={color.name}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Icon Picker */}
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-white/40 uppercase tracking-widest font-bold">Icon</span>
                                        <div className="flex gap-2">
                                            {ICONS.map((iconData) => {
                                                const Icon = iconData.component;
                                                return (
                                                    <button
                                                        key={iconData.name}
                                                        type="button"
                                                        onClick={() => setSelectedIcon(iconData.name === selectedIcon ? null : iconData.name)}
                                                        className={cn(
                                                            "p-2 rounded-lg transition-all duration-300",
                                                            selectedIcon === iconData.name ? "bg-white/20 text-white" : "text-white/40 hover:bg-white/10 hover:text-white"
                                                        )}
                                                        title={iconData.name}
                                                    >
                                                        <Icon size={16} />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </form>
        </div>
    );
}
