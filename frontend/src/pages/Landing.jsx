import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Zap, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { currentUser } = useAuth();

  if (currentUser) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="px-8 py-6 flex justify-between items-center bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/50">
        <div className="flex items-center gap-2 text-primary font-bold text-2xl">
          <CheckCircle className="text-accent" size={28} />
          <span>TaskFlow</span>
        </div>
        <div className="flex gap-4">
          <Link to="/login" className="px-5 py-2.5 text-text font-medium hover:text-primary transition-colors">Log In</Link>
          <Link to="/signup" className="px-5 py-2.5 bg-primary text-white rounded-full font-medium hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">Sign Up</Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10 mix-blend-multiply animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent/20 rounded-full blur-3xl -z-10 mix-blend-multiply animate-pulse" style={{ animationDelay: '2s' }}></div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-secondary max-w-4xl tracking-tight leading-tight mb-6">
          Manage your tasks with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">absolute ease</span>
        </h1>
        <p className="text-xl text-textLight max-w-2xl mb-12 leading-relaxed">
          The only task management tool you need to organize your life, boost productivity, and get things done effortlessly.
        </p>
        
        <div className="flex gap-4 flex-col sm:flex-row">
          <Link to="/signup" className="group px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:bg-blue-600 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2">
            Get Started Free
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4">
          {[
            { icon: <Zap className="text-accent mb-4" size={32} />, title: 'Lightning Fast', desc: 'Built for speed with real-time updates and seamless interactions.' },
            { icon: <Shield className="text-green-500 mb-4" size={32} />, title: 'Secure & Private', desc: 'Your data is encrypted and backed by Firebase security.' },
            { icon: <CheckCircle className="text-primary mb-4" size={32} />, title: 'Stay Organized', desc: 'Powerful sorting, tracking, and history features to keep you on top.' },
          ].map((feature, i) => (
            <div key={i} className="bg-surface p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              {feature.icon}
              <h3 className="text-xl font-bold text-secondary mb-2">{feature.title}</h3>
              <p className="text-textLight">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Landing;
