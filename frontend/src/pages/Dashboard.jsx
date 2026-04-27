import React, { useEffect, useState } from 'react';
import { useTask } from '../context/TaskContext';
import { CheckCircle, Clock, ListTodo, Plus, X } from 'lucide-react';

const Dashboard = () => {
  const { fetchTasks, stats, addTask } = useTask();
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTask(title, description);
    setTitle('');
    setDescription('');
    setShowModal(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto w-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-secondary mb-1">Dashboard</h1>
          <p className="text-textLight">Here's a quick overview of your tasks.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 hover:bg-blue-600 transition-all shadow-sm hover:shadow"
        >
          <Plus size={20} />
          Quick Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-primary">
            <ListTodo size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-textLight">Total Tasks</p>
            <p className="text-3xl font-bold text-secondary">{stats.total}</p>
          </div>
        </div>
        
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center text-green-500">
            <CheckCircle size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-textLight">Completed</p>
            <p className="text-3xl font-bold text-secondary">{stats.completed}</p>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center text-accent">
            <Clock size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-textLight">Pending</p>
            <p className="text-3xl font-bold text-secondary">{stats.pending}</p>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-secondary">Add New Task</h2>
              <button onClick={() => setShowModal(false)} className="text-textLight hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleAddTask} className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-secondary mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  placeholder="E.g. Review pull requests"
                  autoFocus
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-secondary mb-1">Description (Optional)</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                  placeholder="Add some details..."
                ></textarea>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 text-secondary font-medium hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-primary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-600 transition-colors shadow-sm"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
