
import React, { useState } from 'react';
import { Plus, GripVertical, CheckCircle2, Clock, AlertCircle, Sparkles } from 'lucide-react';
import { Task } from '../types';

const TaskOrganizer: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Prepare Q3 Reports', description: 'Compile financial data for stakeholders', priority: 'High', status: 'Doing', assignee: 'Sarah' },
    { id: '2', title: 'Onboard New Intern', description: 'Schedule introductory meetings', priority: 'Medium', status: 'Todo', assignee: 'Sarah' },
    { id: '3', title: 'Update Client Deck', description: 'Refine visual assets for TechCorp presentation', priority: 'High', status: 'Todo', assignee: 'Sarah' },
    { id: '4', title: 'Weekly Team Sync', description: 'Book a room and send agenda', priority: 'Low', status: 'Done', assignee: 'Sarah' },
  ]);

  const columns = ['Todo', 'Doing', 'Done'] as const;

  const getPriorityColor = (p: string) => {
    switch(p) {
      case 'High': return 'text-red-600 bg-red-50 border-red-100';
      case 'Medium': return 'text-orange-600 bg-orange-50 border-orange-100';
      default: return 'text-blue-600 bg-blue-50 border-blue-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Task Organization</h2>
          <p className="text-sm text-gray-500 mt-1">Organizing workflows for colleague: <span className="font-semibold text-gray-700 underline decoration-blue-500 underline-offset-4">Sarah Miller</span></p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm transition-all">
          <Sparkles size={16} className="text-indigo-500" />
          Auto-Prioritize
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => (
          <div key={col} className="bg-gray-100/50 rounded-2xl p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${col === 'Todo' ? 'bg-gray-400' : col === 'Doing' ? 'bg-blue-500' : 'bg-green-500'}`}></span>
                <h3 className="font-bold text-gray-700 uppercase text-xs tracking-widest">{col}</h3>
                <span className="text-[10px] px-2 py-0.5 bg-gray-200 text-gray-500 rounded-full font-bold">
                  {tasks.filter(t => t.status === col).length}
                </span>
              </div>
              <Plus size={16} className="text-gray-400 cursor-pointer hover:text-gray-600" />
            </div>

            <div className="space-y-3">
              {tasks.filter(t => t.status === col).map(task => (
                <div key={task.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <GripVertical size={14} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
                  </div>
                  <h4 className="font-semibold text-gray-800 text-sm">{task.title}</h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
                  
                  <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[10px] text-gray-400">
                      <Clock size={12} />
                      <span>Due Tomorrow</span>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[10px] font-bold">
                      SM
                    </div>
                  </div>
                </div>
              ))}
              
              <button className="w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-xs font-medium text-gray-400 hover:border-gray-300 hover:text-gray-500 transition-all">
                + Add Card
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-indigo-900 rounded-2xl p-6 text-white overflow-hidden relative">
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-2 max-w-lg">
            <h3 className="text-xl font-bold flex items-center gap-2">
               <AlertCircle size={20} className="text-indigo-300" />
               Colleague Summary
            </h3>
            <p className="text-sm text-indigo-100 leading-relaxed">
              Sarah currently has 3 active tasks assigned. Her bandwidth is at 80%. Consider moving "Onboard New Intern" to next week to avoid burnout.
            </p>
          </div>
          <button className="px-6 py-2 bg-white text-indigo-900 font-bold rounded-xl text-sm shadow-xl hover:scale-105 transition-all active:scale-95">
            Optimize Schedule
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
      </div>
    </div>
  );
};

export default TaskOrganizer;
