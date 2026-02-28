import { useState } from 'react';
import { motion } from 'motion/react';
import { Trash2, Edit2, Check } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
}

interface TaskCardProps {
  task: Task;
  onUpdate: (id: number, updates: Partial<Task>) => void;
  onDelete: (id: number) => void;
}

const statusStyles = {
  PENDING: {
    border: 'border-yellow-600/50',
    color: 'text-yellow-400',
    glowColor: 'yellow',
  },
  IN_PROGRESS: {
    border: 'border-blue-600/50',
    color: 'text-blue-400',
    glowColor: 'blue',
  },
  COMPLETED: {
    border: 'border-green-600/50',
    color: 'text-green-400',
    glowColor: 'green',
  },
};

export function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
  });

  const styles = statusStyles[task.status];

  const handleSave = () => {
    onUpdate(task.id, editData);
    setIsEditing(false);
  };

  const handleStatusChange = (newStatus: Task['status']) => {
    onUpdate(task.id, { status: newStatus });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, x: -100 }}
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ duration: 0.3 }}
      className={`relative bg-gray-900 ${styles.border} border-3 rounded-3xl p-7 group overflow-hidden`}
    >
      {/* Glow effect from bottom */}
      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t ${
          styles.glowColor === 'yellow' ? 'from-yellow-500/20' :
          styles.glowColor === 'blue' ? 'from-blue-500/20' :
          'from-green-500/20'
        } to-transparent opacity-0 group-hover:opacity-100 rounded-3xl`}
        initial={{ y: '100%' }}
        whileHover={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
      
      {/* Outer glow blur */}
      <motion.div
        className={`absolute inset-0 blur-2xl ${
          styles.glowColor === 'yellow' ? 'bg-yellow-500' :
          styles.glowColor === 'blue' ? 'bg-blue-500' :
          'bg-green-500'
        } opacity-0 group-hover:opacity-20`}
        initial={{ scale: 0 }}
        whileHover={{ scale: 1.5 }}
        transition={{ duration: 0.6 }}
      />

      {isEditing ? (
        <div className="space-y-4 relative z-10">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl focus:border-green-500 focus:outline-none text-lg font-bold text-white transition-all"
          />
          <textarea
            value={editData.description}
            onChange={(e) => setEditData({ ...editData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 bg-gray-800 border-2 border-gray-700 rounded-xl focus:border-green-500 focus:outline-none transition-all resize-none text-base text-white"
          />
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="relative flex-1 px-4 py-3 bg-gray-800 border-2 border-green-600/50 text-white rounded-xl transition-colors flex items-center justify-center gap-2 font-bold text-lg overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-green-500 via-green-400 to-green-300 opacity-0 group-hover:opacity-100"
                initial={{ y: '100%' }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.5 }}
              />
              <Check className="w-5 h-5 relative z-10 group-hover:text-black transition-colors" />
              <span className="relative z-10 group-hover:text-black transition-colors">Save</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(false)}
              className="px-4 py-3 bg-gray-800 border-2 border-gray-700 text-gray-300 rounded-xl hover:bg-gray-700 transition-colors font-bold text-lg"
            >
              Cancel
            </motion.button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-start justify-between mb-5 relative z-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div 
                  className={`w-4 h-4 ${
                    styles.glowColor === 'yellow' ? 'bg-yellow-500' :
                    styles.glowColor === 'blue' ? 'bg-blue-500' :
                    'bg-green-500'
                  } rounded-full`} 
                />
                <h3 className="font-black text-2xl text-white">{task.title}</h3>
              </div>
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsEditing(true)}
                className="p-2 rounded-xl bg-gray-800 border-2 border-gray-700 hover:border-gray-600 transition-colors"
              >
                <Edit2 className="w-5 h-5 text-gray-300" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onDelete(task.id)}
                className="p-2 rounded-xl bg-gray-800 border-2 border-red-600/50 text-red-400 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          <p className="text-gray-300 text-lg mb-6 leading-relaxed line-clamp-3 font-medium relative z-10">{task.description}</p>

          <div className="flex flex-wrap gap-3 relative z-10">
            {(['PENDING', 'IN_PROGRESS', 'COMPLETED'] as const).map((status) => (
              <motion.button
                key={status}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleStatusChange(status)}
                className={`relative px-5 py-2 rounded-xl text-base font-bold transition-all overflow-hidden group/btn ${
                  task.status === status
                    ? `${statusStyles[status].border} border-2 ${statusStyles[status].color}`
                    : 'bg-gray-800 text-gray-400 border-2 border-gray-700'
                }`}
              >
                {task.status === status && (
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t ${
                      statusStyles[status].glowColor === 'yellow' ? 'from-yellow-500/30' :
                      statusStyles[status].glowColor === 'blue' ? 'from-blue-500/30' :
                      'from-green-500/30'
                    } to-transparent`}
                  />
                )}
                <span className="relative z-10">
                  {status === 'IN_PROGRESS' ? 'In Progress' : status.charAt(0) + status.slice(1).toLowerCase()}
                </span>
              </motion.button>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
}
