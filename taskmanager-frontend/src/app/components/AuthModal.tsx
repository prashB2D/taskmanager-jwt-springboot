import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { authAPI } from '../../services/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'register';
  onSuccess: (userData: { id: number; name: string; email: string; token: string }) => void;
}

export function AuthModal({ isOpen, onClose, mode: initialMode, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let userData;
      if (mode === 'login') {
        console.log('[AuthModal] Attempting login with:', formData.email);
        userData = await authAPI.login(formData.email, formData.password);
        console.log('[AuthModal] Login response:', userData);
      } else {
        console.log('[AuthModal] Attempting register with:', formData.email);
        userData = await authAPI.register(formData.name, formData.email, formData.password);
        console.log('[AuthModal] Register response:', userData);
      }

      if (!userData || !userData.token) {
        console.error('[AuthModal] CRITICAL: Response does NOT contain token!', userData);
        throw new Error('Server did not return authentication token');
      }

      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created successfully!');
      onSuccess(userData);
      onClose();
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Something went wrong');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setFormData({ name: '', email: '', password: '' });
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
            className="relative w-full max-w-md group"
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

              <div className="text-center mb-10 relative z-10">
                <h2 className="text-4xl font-black mb-3 text-white">
                  {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-gray-400 text-xl font-semibold">
                  {mode === 'login' ? 'Sign in to continue' : 'Start your journey today'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                {mode === 'register' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="relative group"
                  >
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 z-10" />
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required={mode === 'register'}
                      className="w-full pl-14 pr-4 py-4 bg-gray-900 border-2 border-gray-800 rounded-xl focus:border-green-500 focus:outline-none text-lg text-white transition-all relative overflow-hidden"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none rounded-xl"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  </motion.div>
                )}

                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 z-10" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full pl-14 pr-4 py-4 bg-gray-900 border-2 border-gray-800 rounded-xl focus:border-green-500 focus:outline-none text-lg text-white transition-all relative"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none rounded-xl"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 z-10" />
                  <input
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="w-full pl-14 pr-4 py-4 bg-gray-900 border-2 border-gray-800 rounded-xl focus:border-green-500 focus:outline-none text-lg text-white transition-all relative"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none rounded-xl"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="relative w-full py-4 bg-gray-800 border-2 border-gray-700 text-white rounded-xl font-bold text-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden group"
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
                  {isLoading ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin relative z-10" />
                      <span className="relative z-10">Processing...</span>
                    </>
                  ) : (
                    <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                      {mode === 'login' ? 'Sign In' : 'Create Account'}
                    </span>
                  )}
                </motion.button>
              </form>

              <div className="mt-8 text-center text-gray-400 text-lg relative z-10">
                {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button
                  onClick={toggleMode}
                  className="text-green-500 hover:text-green-400 font-bold transition-colors"
                >
                  {mode === 'login' ? 'Sign Up' : 'Sign In'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
