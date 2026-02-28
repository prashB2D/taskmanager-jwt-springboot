import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

interface CreateTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (task: { title: string; description: string; status: string }) => void;
}

export function CreateTaskModal({ isOpen, onClose, onCreate }: CreateTaskModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'PENDING',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(formData);
    setFormData({ title: '', description: '', status: 'PENDING' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl"
          >
            <motion.div
              className="absolute -inset-2 bg-gradient-to-t from-green-500 to-transparent opacity-30 blur-2xl"
            />
            
            {/* Modal content */}
            <div className="relative bg-black border-2 border-gray-800 rounded-3xl p-10 shadow-2xl overflow-hidden">
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-green-500/10 to-transparent"
              />
              
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-20"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="relative w-16 h-16 rounded-2xl bg-gray-800 border-2 border-gray-700 flex items-center justify-center overflow-hidden group">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-green-500 to-transparent opacity-0 group-hover:opacity-50"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  <Sparkles className="w-8 h-8 text-green-400 relative z-10" />
                </div>
                <div>
                  <h2 className="text-4xl font-black text-white">Create New Task</h2>
                  <p className="text-gray-400 text-lg font-semibold">Add a new task to your workflow</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div>
                  <label className="block text-xl font-bold mb-3 text-white">
                    Task Title
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      placeholder="Enter task title..."
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                      className="w-full px-5 py-4 bg-gray-900 border-2 border-gray-800 rounded-xl focus:border-green-500 focus:outline-none transition-all text-lg text-white"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none rounded-xl"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xl font-bold mb-3 text-white">
                    Description
                  </label>
                  <div className="relative group">
                    <textarea
                      placeholder="Describe your task..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                      rows={5}
                      className="w-full px-5 py-4 bg-gray-900 border-2 border-gray-800 rounded-xl focus:border-green-500 focus:outline-none transition-all resize-none text-lg text-white"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none rounded-xl"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xl font-bold mb-3 text-white">
                    Status
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: 'PENDING', label: 'Pending', color: 'yellow' },
                      { value: 'IN_PROGRESS', label: 'In Progress', color: 'blue' },
                      { value: 'COMPLETED', label: 'Completed', color: 'green' },
                    ].map((status) => (
                      <motion.button
                        key={status.value}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFormData({ ...formData, status: status.value })}
                        className={`relative p-5 rounded-2xl border-2 transition-all overflow-hidden group ${
                          formData.status === status.value
                            ? `border-${status.color}-600/50 bg-gray-800`
                            : 'border-gray-700 bg-gray-900'
                        }`}
                      >
                        <motion.div
                          className={`absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t ${
                            status.color === 'yellow' ? 'from-yellow-500/20' :
                            status.color === 'blue' ? 'from-blue-500/20' :
                            'from-green-500/20'
                          } to-transparent opacity-0 group-hover:opacity-100`}
                          initial={{ y: '100%' }}
                          whileHover={{ y: 0 }}
                          transition={{ duration: 0.5 }}
                        />
                        <div className={`text-lg font-bold relative z-10 ${
                          formData.status === status.value
                            ? status.color === 'yellow' ? 'text-yellow-400' :
                              status.color === 'blue' ? 'text-blue-400' :
                              'text-green-400'
                            : 'text-gray-400'
                        }`}>
                          {status.label}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="relative w-full py-5 bg-gray-800 border-2 border-gray-700 text-white rounded-2xl font-bold text-2xl transition-all duration-300 mt-8 overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-green-500 via-green-400 to-green-300 opacity-0 group-hover:opacity-100"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover:opacity-20"
                    initial={{ y: '100%' }}
                    whileHover={{ y: '-50%' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-0 blur-2xl bg-green-500 opacity-0 group-hover:opacity-70"
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 2 }}
                    transition={{ duration: 0.7 }}
                  />
                  <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                    Create Task
                  </span>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
