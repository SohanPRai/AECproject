import React, { useEffect, useMemo } from 'react';
import { useTask } from '../context/TaskContext';
import { CheckCircle2, History as HistoryIcon } from 'lucide-react';

const History = () => {
  const { tasks, fetchTasks, loading } = useTask();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const completedTasks = useMemo(() => {
    return tasks.filter(task => task.status === 'Completed');
  }, [tasks]);

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      <div className="mb-8 flex items-center gap-3">
        <div className="w-12 h-12 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
          <HistoryIcon size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-secondary mb-1">History</h1>
          <p className="text-textLight">Your accomplished goals and completed tasks.</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : completedTasks.length === 0 ? (
        <div className="bg-surface p-16 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 size={40} />
          </div>
          <h3 className="text-xl font-bold text-secondary mb-2">No completed tasks yet</h3>
          <p className="text-textLight max-w-md">Once you mark tasks as completed, they will show up here as a record of your achievements.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {completedTasks.map((task) => (
            <div 
              key={task._id} 
              className="bg-surface p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-4 hover:shadow-md transition-shadow"
            >
              <div className="mt-1">
                <CheckCircle2 className="text-green-500" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-secondary">{task.title}</h3>
                {task.description && (
                  <p className="text-textLight mt-1">{task.description}</p>
                )}
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-green-100 text-green-700">
                    Completed
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    Created: {new Date(task.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
