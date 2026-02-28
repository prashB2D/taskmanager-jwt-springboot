import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Zap, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { AuthModal } from './AuthModal';

interface LandingPageProps {
  onLogin: (userData: { id: number; name: string; email: string; token: string }) => void;
}

export function LandingPage({ onLogin }: LandingPageProps) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleGetStarted = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  const handleSignIn = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-10 w-96 h-96 bg-green-500 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-green-400 rounded-full blur-3xl"
        />
      </div>
      
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 container mx-auto px-8 py-8 flex items-center justify-end"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSignIn}
          className="relative px-8 py-3 rounded-2xl border-2 border-white bg-black text-white font-bold text-lg overflow-hidden group"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-green-500 via-green-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            initial={{ y: '100%' }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute inset-0 blur-xl bg-green-500 opacity-0 group-hover:opacity-60"
            initial={{ scale: 0 }}
            whileHover={{ scale: 1.5 }}
            transition={{ duration: 0.6 }}
          />
          <span className="relative z-10 group-hover:text-black transition-colors duration-300">Sign In</span>
        </motion.button>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-8 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4, type: 'spring', stiffness: 100 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gray-900 border-2 border-gray-700 mb-10 relative overflow-hidden group cursor-pointer"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-green-500 to-transparent opacity-0 group-hover:opacity-30"
              initial={{ y: '100%' }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.5 }}
            />
            <Sparkles className="w-6 h-6 text-gray-400 group-hover:text-green-400 transition-colors relative z-10" />
            <span className="text-lg font-bold text-gray-400 group-hover:text-white transition-colors relative z-10">Enterprise Task Management</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-8xl md:text-9xl font-black mb-8 leading-tight text-white"
          >
            Manage Tasks
            <br />
            <span className="relative inline-block group cursor-pointer">
              <motion.span
                className="absolute -inset-2 bg-green-500 blur-2xl opacity-0 group-hover:opacity-50"
                initial={{ y: 20 }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative group-hover:text-green-400 transition-colors duration-500">At Scale</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-3xl text-gray-400 mb-14 max-w-4xl mx-auto font-semibold"
          >
            Enterprise-grade task management platform built for teams who demand excellence.
            Powerful, scalable, and blazingly fast.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGetStarted}
              className="relative px-12 py-6 rounded-2xl bg-gray-900 border-2 border-gray-700 text-white font-bold text-2xl flex items-center gap-3 mx-auto overflow-hidden group"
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
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">Get Started Free</span>
              <ArrowRight className="w-8 h-8 relative z-10 group-hover:text-black transition-colors duration-300" />
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 container mx-auto px-8 py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-10"
        >
          {[
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Blazing performance with real-time updates and instant sync across all devices.',
            },
            {
              icon: Shield,
              title: 'Secure & Private',
              description: 'Enterprise-grade security with end-to-end encryption for your peace of mind.',
            },
            {
              icon: CheckCircle2,
              title: 'Scalable Platform',
              description: 'Built to handle up to 100,000 users with Spring Boot backend architecture.',
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <motion.div
                className="absolute -inset-1 bg-gradient-to-t from-green-500 to-transparent opacity-0 group-hover:opacity-40 blur-xl"
                initial={{ y: 20 }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.5 }}
              />
              <div className="relative bg-gray-900 rounded-3xl p-10 border-2 border-gray-800 group-hover:border-gray-700 transition-all duration-300">
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl"
                  initial={{ y: '100%' }}
                  whileHover={{ y: 0 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="relative w-20 h-20 rounded-2xl bg-gray-800 border-2 border-gray-700 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-green-500 transition-all duration-300 overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-green-500 to-transparent opacity-0 group-hover:opacity-50"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                  <feature.icon className="w-10 h-10 text-gray-400 group-hover:text-green-400 transition-colors relative z-10" />
                </div>
                <h3 className="text-3xl font-bold mb-5 text-white group-hover:text-green-400 transition-colors relative z-10">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-xl relative z-10">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 container mx-auto px-8 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto group"
        >
          <motion.div
            className="absolute -inset-2 bg-gradient-to-t from-green-500 to-transparent opacity-0 group-hover:opacity-40 blur-2xl"
            initial={{ y: 30 }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.6 }}
          />
          <div className="relative bg-gray-900 rounded-3xl border-2 border-gray-800 p-16 text-center overflow-hidden">
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl"
              initial={{ y: '100%' }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.7 }}
            />
            <h2 className="text-6xl font-black mb-8 text-white relative z-10">Ready to Scale Your Workflow?</h2>
            <p className="text-2xl text-gray-400 mb-10 font-semibold relative z-10">
              Join thousands of teams already using our platform to stay organized and productive.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGetStarted}
              className="relative px-12 py-6 rounded-2xl bg-gray-800 border-2 border-gray-700 text-white font-bold text-2xl inline-flex items-center gap-3 overflow-hidden group/btn z-10"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-green-500 via-green-400 to-green-300 opacity-0 group-hover/btn:opacity-100"
                initial={{ y: '100%' }}
                whileHover={{ y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover/btn:opacity-20"
                initial={{ y: '100%' }}
                whileHover={{ y: '-50%' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
              <motion.div
                className="absolute inset-0 blur-2xl bg-green-500 opacity-0 group-hover/btn:opacity-70"
                initial={{ scale: 0 }}
                whileHover={{ scale: 2 }}
                transition={{ duration: 0.7 }}
              />
              <span className="relative z-10 group-hover/btn:text-black transition-colors duration-300">Start Your Journey</span>
              <ArrowRight className="w-8 h-8 relative z-10 group-hover/btn:text-black transition-colors duration-300" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t-2 border-gray-900 py-10">
        <div className="container mx-auto px-8 text-center">
          <p className="text-2xl font-bold text-white mb-2">
            Made by <span className="text-green-500">Prashanth Gowda RS</span>
          </p>
          <p className="text-lg text-gray-400 font-semibold">
            Connected Full Secure Backend Spring Boot • Scalable Application up to 100K Users
          </p>
        </div>
      </footer>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        onSuccess={onLogin}
      />
    </div>
  );
}
