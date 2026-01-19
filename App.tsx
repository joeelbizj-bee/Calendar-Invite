
import React, { useState } from 'react';
import { Calendar, MessageSquare, Layout, FileText, ChevronRight, Menu, X } from 'lucide-react';
import CalendarSimulator from './components/CalendarSimulator';
import ReviewResponder from './components/ReviewResponder';
import TaskOrganizer from './components/TaskOrganizer';
import AdvertReviewer from './components/AdvertReviewer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calendar' | 'review' | 'tasks' | 'advert'>('calendar');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const tabs = [
    { id: 'calendar', name: 'Calendar Invite', icon: <Calendar size={20} /> },
    { id: 'review', name: 'Customer Review', icon: <MessageSquare size={20} /> },
    { id: 'tasks', name: 'Task Organization', icon: <Layout size={20} /> },
    { id: 'advert', name: 'Advert Review', icon: <FileText size={20} /> },
  ] as const;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-100 h-16">
          {isSidebarOpen && <span className="font-bold text-xl text-blue-600 tracking-tight">Communica</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500">
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-blue-50 text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className={activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'}>
                {tab.icon}
              </span>
              {isSidebarOpen && <span className="font-medium">{tab.name}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className={`flex items-center gap-3 ${isSidebarOpen ? '' : 'justify-center'}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600"></div>
            {isSidebarOpen && (
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-gray-900">Senior Professional</span>
                <span className="text-[10px] text-gray-500">Assessment Mode</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto google-calendar-scroll relative">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Module</span>
            <ChevronRight size={14} />
            <span className="font-medium text-gray-900">{tabs.find(t => t.id === activeTab)?.name}</span>
          </div>
          <div className="flex gap-3">
             <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
               Save Progress
             </button>
             <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/20">
               Submit Task
             </button>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          {activeTab === 'calendar' && <CalendarSimulator />}
          {activeTab === 'review' && <ReviewResponder />}
          {activeTab === 'tasks' && <TaskOrganizer />}
          {activeTab === 'advert' && <AdvertReviewer />}
        </div>
      </main>
    </div>
  );
};

export default App;
