import React, { useEffect } from 'react';
import { useTask } from '../context/TaskContext';
import clsx from 'clsx';
import { Circle, CheckCircle2 } from 'lucide-react';

const TaskList = () => {
  const { tasks, fetchTasks, loading, toggleTaskStatus } = useTask();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary mb-1">Task List</h1>
        <p className="text-textLight">Manage all your ongoing and completed tasks.</p>
      </div>

      {loading ? (
        <div className="flex justify-center p-12">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="bg-surface p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
          <p className="text-textLight text-lg">No tasks found. Create one from the Dashboard!</p>
        </div>
      ) : (
        <div className="bg-surface rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <ul className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <li 
                key={task._id} 
                className={clsx(
                  "p-5 flex items-start gap-4 transition-colors hover:bg-slate-50/50 group",
                  task.status === 'Completed' ? "opacity-75" : ""
                )}
              >
                <button 
                  onClick={() => toggleTaskStatus(task._id)}
                  className="mt-0.5 text-slate-300 hover:text-primary transition-colors flex-shrink-0"
                >
                  {task.status === 'Completed' ? (
                    <CheckCircle2 className="text-green-500" size={24} />
                  ) : (
                    <Circle className="group-hover:text-primary" size={24} />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <h3 className={clsx(
                    "text-lg font-medium truncate transition-all duration-200",
                    task.status === 'Completed' ? "text-slate-400 line-through" : "text-secondary"
                  )}>
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className={clsx(
                      "text-sm mt-1",
                      task.status === 'Completed' ? "text-slate-400" : "text-textLight"
                    )}>
                      {task.description}
                    </p>
                  )}
                  <div className="mt-3 flex items-center gap-3">
                    <span className={clsx(
                      "text-xs px-2.5 py-1 rounded-full font-medium",
                      task.status === 'Completed' ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    )}>
                      {task.status}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TaskList;
