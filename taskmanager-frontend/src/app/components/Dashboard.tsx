import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, LogOut, Menu, X } from 'lucide-react';
import { TaskList } from './TaskList';
import { CreateTaskModal } from './CreateTaskModal';
import { toast } from 'sonner';
import { taskAPI } from '../../services/api';

interface User {
  id: number;
  name: string;
  email: string;
  token: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  createdAt?: string;
  updatedAt?: string;
}

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export function Dashboard({ user, onLogout }: DashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'IN_PROGRESS' | 'COMPLETED'>('ALL');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await taskAPI.getTasks();
      setTasks(data);
    } catch (error) {
      toast.error('Failed to load tasks');
      console.error('Error fetching tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (taskData: { title: string; description: string; status: string }) => {
    try {
      const newTask = await taskAPI.createTask(taskData.title, taskData.description, taskData.status);
      setTasks([newTask, ...tasks]);
      toast.success('Task created successfully!');
      setShowCreateModal(false);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to create task');
      }
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (id: number, updates: Partial<Task>) => {
    try {
      const updatedTask = await taskAPI.updateTask(id, updates);
      setTasks(tasks.map(task => task.id === id ? updatedTask : task));
      toast.success('Task updated!');
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to update task');
      }
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await taskAPI.deleteTask(id);
      setTasks(tasks.filter(task => task.id !== id));
      toast.success('Task deleted!');
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to delete task');
      }
      console.error('Error deleting task:', error);
    }
  };

  const filteredTasks = filter === 'ALL' ? tasks : tasks.filter(t => t.status === filter);

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'PENDING').length,
    inProgress: tasks.filter(t => t.status === 'IN_PROGRESS').length,
    completed: tasks.filter(t => t.status === 'COMPLETED').length,
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-80 bg-gray-900 border-r-2 border-gray-800 flex flex-col"
          >
            <div className="p-8 border-b-2 border-gray-800">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-black text-white">Dashboard</h2>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden text-gray-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-2">
                <p className="text-xl font-bold text-white">{user.name}</p>
                <p className="text-sm text-gray-400 font-semibold">{user.email}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="p-8 space-y-4">
              <h3 className="text-xl font-black text-white mb-6">Statistics</h3>
              
              <div className="relative p-5 bg-gray-800 rounded-2xl border-2 border-gray-700 group overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-gray-600/20 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="flex justify-between items-center relative z-10">
                  <span className="text-lg font-bold text-gray-300">Total Tasks</span>
                  <span className="text-3xl font-black text-white">{stats.total}</span>
                </div>
              </div>

              <div className="relative p-5 bg-gray-800 rounded-2xl border-2 border-yellow-600/50 group overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className="absolute inset-0 blur-xl bg-yellow-500 opacity-0 group-hover:opacity-10"
                />
                <div className="flex justify-between items-center relative z-10">
                  <span className="text-lg font-bold text-yellow-400">Pending</span>
                  <span className="text-3xl font-black text-yellow-400">{stats.pending}</span>
                </div>
              </div>

              <div className="relative p-5 bg-gray-800 rounded-2xl border-2 border-blue-600/50 group overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className="absolute inset-0 blur-xl bg-blue-500 opacity-0 group-hover:opacity-10"
                />
                <div className="flex justify-between items-center relative z-10">
                  <span className="text-lg font-bold text-blue-400">In Progress</span>
                  <span className="text-3xl font-black text-blue-400">{stats.inProgress}</span>
                </div>
              </div>

              <div className="relative p-5 bg-gray-800 rounded-2xl border-2 border-green-600/50 group overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-green-500/20 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  className="absolute inset-0 blur-xl bg-green-500 opacity-0 group-hover:opacity-10"
                />
                <div className="flex justify-between items-center relative z-10">
                  <span className="text-lg font-bold text-green-400">Completed</span>
                  <span className="text-3xl font-black text-green-400">{stats.completed}</span>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="p-8 space-y-3">
              <h3 className="text-xl font-black text-white mb-6">Filters</h3>
              
              {(['ALL', 'PENDING', 'IN_PROGRESS', 'COMPLETED'] as const).map((status) => (
                <motion.button
                  key={status}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFilter(status)}
                  className={`relative w-full p-4 rounded-xl text-left font-bold text-lg transition-all overflow-hidden group ${
                    filter === status
                      ? 'bg-gray-800 text-white border-2 border-green-500'
                      : 'bg-gray-800 text-gray-400 border-2 border-gray-700'
                  }`}
                >
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-green-500/20 to-transparent opacity-0 group-hover:opacity-100"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    className="absolute inset-0 blur-xl bg-green-500 opacity-0 group-hover:opacity-10"
                  />
                  <span className="relative z-10">
                    {status === 'ALL' ? 'All Tasks' : status === 'IN_PROGRESS' ? 'In Progress' : status.charAt(0) + status.slice(1).toLowerCase()}
                  </span>
                </motion.button>
              ))}
            </div>

            <div className="mt-auto p-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onLogout}
                className="relative w-full px-6 py-4 rounded-xl border-2 border-red-600/50 bg-gray-800 text-red-400 font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group"
              >
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-red-500/20 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.5 }}
                />
                <LogOut className="w-6 h-6 relative z-10" />
                <span className="relative z-10">Logout</span>
              </motion.button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-gray-900 border-b-2 border-gray-800 py-6 px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {!sidebarOpen && (
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
                >
                  <Menu className="w-8 h-8 text-white" />
                </button>
              )}
              <h1 className="text-4xl font-black text-white">Tasks</h1>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateModal(true)}
              className="relative px-8 py-4 bg-gray-800 border-2 border-gray-700 text-white rounded-2xl font-bold text-xl flex items-center gap-3 overflow-hidden group"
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
              <Plus className="w-7 h-7 relative z-10 group-hover:text-black transition-colors duration-300" />
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">New Task</span>
            </motion.button>
          </div>
        </header>

        {/* Task List */}
        <main className="flex-1 p-8 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full"
              />
            </div>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          )}
        </main>
      </div>

      <CreateTaskModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateTask}
      />
    </div>
  );
}
