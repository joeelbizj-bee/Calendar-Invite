
import React, { useState, useRef, useEffect } from 'react';
import { Clock, Users, MapPin, AlignLeft, Bell, Calendar as CalendarIcon, X, ChevronLeft, ChevronRight, Search, HelpCircle, Settings, Menu, Plus, Grid3X3, Video, Paperclip, Check } from 'lucide-react';

const CalendarSimulator: React.FC = () => {
  const [showModal, setShowModal] = useState(true);
  const [userName, setUserName] = useState({ first: 'Joel', last: 'Biz' });
  const calendarRef = useRef<HTMLDivElement>(null);

  // Constants for December 2025 (or current month if requested, but screenshot showed Dec 2025)
  // Let's stick to the prompt's "current month" logic but use the high-fidelity Dec 2025 UI style.
  const now = new Date();
  const currentMonth = now.toLocaleString('default', { month: 'long' });
  const currentYear = now.getFullYear();

  // Logic to find the second Thursday of the current month
  const getSecondThursday = (date: Date) => {
    const d = new Date(date.getFullYear(), date.getMonth(), 1);
    let count = 0;
    while (count < 2) {
      if (d.getDay() === 4) count++; // 4 = Thursday
      if (count < 2) d.setDate(d.getDate() + 1);
    }
    return d;
  };

  const secondThursday = getSecondThursday(now);
  const secondThursdayStr = secondThursday.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const [form, setForm] = useState({
    title: 'Team Meeting',
    date: secondThursdayStr,
    startTime: '12:00pm',
    endTime: '12:30pm',
    repeat: 'Monthly on the third Wednesday',
    endAfter: 4,
    color: '#a142f4', // Google Calendar Purple
    agenda: `AGENDA\n\n• Introduction\n• Last Meeting’s Minutes\n• New Business\n• Additional Updates\n• Open Discussion`,
    notifications: [
      { type: 'email', time: '24 hours' },
      { type: 'notification', time: '10 minutes' }
    ]
  });

  const handleDownload = () => {
    const fileName = `Calendar_${userName.first}_${userName.last}.png`;
    alert(`Screenshot Guide:\n1. Ensure the form fields match the task exactly.\n2. Your file name should be: ${fileName}\n3. Use your system screenshot tool to capture.`);
  };

  return (
    <div className="space-y-4 font-sans text-[#e8eaed]">
      {/* Control Panel for Submission */}
      <div className="bg-[#2d2e31] p-4 rounded-xl border border-[#3c4043] shadow-sm flex flex-wrap items-center gap-4 no-print">
        <div className="flex-1 flex gap-2">
          <input 
            type="text" 
            placeholder="First Name" 
            className="px-3 py-2 bg-[#1f1f1f] border border-[#3c4043] rounded-lg text-sm focus:ring-1 focus:ring-blue-400 outline-none"
            value={userName.first}
            onChange={(e) => setUserName({ ...userName, first: e.target.value })}
          />
          <input 
            type="text" 
            placeholder="Last Name" 
            className="px-3 py-2 bg-[#1f1f1f] border border-[#3c4043] rounded-lg text-sm focus:ring-1 focus:ring-blue-400 outline-none"
            value={userName.last}
            onChange={(e) => setUserName({ ...userName, last: e.target.value })}
          />
        </div>
        <button 
          onClick={handleDownload}
          className="px-4 py-2 bg-[#8ab4f8] text-[#202124] rounded-lg text-sm font-semibold hover:bg-blue-300 transition-all"
        >
          Prepare Screenshot Name
        </button>
      </div>

      {/* Main Calendar Interface (Dark Mode) */}
      <div ref={calendarRef} className="bg-[#1f1f1f] border border-[#3c4043] rounded-lg shadow-2xl overflow-hidden min-h-[850px] flex flex-col relative select-none">
        
        {/* Google Calendar Header */}
        <header className="flex items-center justify-between px-4 py-2 border-b border-[#3c4043] h-16">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#3c4043] rounded-full text-[#e8eaed]"><Menu size={22} /></button>
            <div className="flex items-center gap-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Google_Calendar_icon_%282020%29.svg" className="w-8 h-8" alt="Calendar Icon" />
              <span className="text-2xl text-[#e8eaed] font-normal tracking-tight">Calendar</span>
            </div>
            <button className="ml-10 px-4 py-2 border border-[#5f6368] rounded-md text-sm font-medium text-[#e8eaed] hover:bg-[#3c4043]">Today</button>
            <div className="flex items-center gap-2 ml-4">
              <button className="p-1 hover:bg-[#3c4043] rounded-full"><ChevronLeft size={20} /></button>
              <button className="p-1 hover:bg-[#3c4043] rounded-full"><ChevronRight size={20} /></button>
            </div>
            <h2 className="text-2xl text-[#e8eaed] ml-4 font-normal">{currentMonth} {currentYear}</h2>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-[#3c4043] rounded-full"><Search size={22} /></button>
            <button className="p-2 hover:bg-[#3c4043] rounded-full"><HelpCircle size={22} /></button>
            <button className="p-2 hover:bg-[#3c4043] rounded-full"><Settings size={22} /></button>
            <div className="ml-4 px-3 py-1.5 border border-[#5f6368] rounded-md flex items-center gap-4 text-sm font-medium hover:bg-[#3c4043] cursor-pointer">
              Month <ChevronRight size={14} className="rotate-90" />
            </div>
            <div className="flex gap-1 ml-4 border-l border-[#3c4043] pl-4">
               <button className="p-2 bg-[#004a77] text-[#c2e7ff] rounded-lg"><CalendarIcon size={20} /></button>
               <button className="p-2 hover:bg-[#3c4043] rounded-lg"><Check size={20} /></button>
               <button className="p-2 hover:bg-[#3c4043] rounded-lg"><Grid3X3 size={20} /></button>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <aside className="w-64 border-r border-[#3c4043] p-4 space-y-8 flex-shrink-0 bg-[#1f1f1f]">
            <button 
              onClick={() => setShowModal(true)}
              className="flex items-center gap-3 px-6 py-4 bg-[#3c4043] rounded-2xl text-sm font-medium text-[#e8eaed] hover:bg-[#4a4d51] transition-all shadow-md group"
            >
              <Plus size={24} className="text-[#8ab4f8] group-hover:scale-110 transition-transform" />
              <span className="text-lg">Create</span>
              <ChevronRight size={14} className="rotate-90 ml-4 opacity-60" />
            </button>
            
            <div className="space-y-4">
              <div className="text-sm font-medium text-[#e8eaed] flex items-center justify-between px-2">
                <span>{currentMonth} {currentYear}</span>
                <div className="flex gap-4">
                  <ChevronLeft size={16} className="cursor-pointer" />
                  <ChevronRight size={16} className="cursor-pointer" />
                </div>
              </div>
              <div className="grid grid-cols-7 text-[10px] text-[#9aa0a6] font-medium text-center gap-y-3">
                {['S','M','T','W','T','F','S'].map(d => <div key={d} className="h-6 flex items-center justify-center">{d}</div>)}
                {Array.from({ length: 35 }).map((_, i) => {
                  const d = new Date(now.getFullYear(), now.getMonth(), 1);
                  const firstDay = d.getDay();
                  const dayNum = i - firstDay + 1;
                  const isToday = dayNum === secondThursday.getDate();
                  const isVisible = dayNum > 0 && dayNum <= 31;
                  return (
                    <div key={i} className={`h-6 w-6 mx-auto flex items-center justify-center rounded-full cursor-pointer hover:bg-[#3c4043] transition-colors ${isVisible && isToday ? 'bg-[#8ab4f8] text-[#202124] font-bold' : isVisible ? '' : 'text-[#5f6368]'}`}>
                      {isVisible ? dayNum : ''}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#3c4043] space-y-4">
              <div className="text-sm font-medium px-2">My calendars <ChevronRight size={14} className="rotate-90 inline ml-2" /></div>
              <div className="space-y-2 px-2 text-sm text-[#e8eaed]">
                <div className="flex items-center gap-3"><div className="w-4 h-4 bg-[#039be5] rounded-sm"></div> {userName.first} {userName.last}</div>
                <div className="flex items-center gap-3"><div className="w-4 h-4 bg-[#33b679] rounded-sm"></div> Birthdays</div>
                <div className="flex items-center gap-3"><div className="w-4 h-4 bg-[#3f51b5] rounded-sm"></div> Tasks</div>
              </div>
            </div>
          </aside>

          {/* Grid View */}
          <div className="flex-1 grid grid-cols-7 grid-rows-5 bg-[#1f1f1f] relative overflow-hidden">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
              <div key={day} className="border-r border-b border-[#3c4043] p-1 text-[11px] font-medium text-[#9aa0a6] text-center uppercase tracking-wider">
                {day}
              </div>
            ))}
            {Array.from({ length: 35 }).map((_, i) => {
              const d = new Date(now.getFullYear(), now.getMonth(), 1);
              const firstDay = d.getDay();
              const day = i - firstDay + 1;
              const isTargetDay = day === secondThursday.getDate();
              const isVisible = day > 0 && day <= 31;
              
              return (
                <div key={i} className="border-r border-b border-[#3c4043] p-1 relative min-h-[140px] hover:bg-[#28292c]">
                  <span className={`text-xs text-[#9aa0a6] block text-center mb-1 ${isTargetDay ? 'bg-[#8ab4f8] text-[#202124] w-6 h-6 rounded-full mx-auto flex items-center justify-center' : ''}`}>
                    {isVisible ? day : ''}
                  </span>
                  {isTargetDay && (
                    <div className="space-y-1">
                      <div className="bg-[#a142f4] text-white text-[11px] px-2 py-1 rounded flex items-center gap-2 cursor-pointer shadow-sm">
                        <div className="w-2 h-2 rounded-full bg-white/50"></div> 12pm Team Meeting
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Event Creation Modal */}
            {showModal && (
              <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                <div className="bg-[#2d2e31] w-[500px] rounded-2xl shadow-2xl border border-[#3c4043] animate-in zoom-in-95 duration-200 text-[#e8eaed]">
                  
                  {/* Modal Header */}
                  <div className="flex items-center justify-between p-3">
                    <button className="p-2 hover:bg-[#3c4043] rounded-full text-[#9aa0a6]"><Menu size={18} /></button>
                    <button onClick={() => setShowModal(false)} className="p-2 hover:bg-[#3c4043] rounded-full text-[#9aa0a6]"><X size={20} /></button>
                  </div>
                  
                  <div className="px-10 pb-6 space-y-6 max-h-[70vh] overflow-y-auto google-calendar-scroll">
                    {/* Title input */}
                    <div className="relative">
                      <input 
                        className="w-full text-2xl bg-transparent border-b border-[#3c4043] focus:border-[#8ab4f8] outline-none pb-2 placeholder-[#9aa0a6] font-normal"
                        placeholder="Add title"
                        value={form.title}
                        onChange={(e) => setForm({...form, title: e.target.value})}
                      />
                    </div>

                    {/* Action Selectors */}
                    <div className="flex gap-1">
                      {['Event', 'Task', 'Appointment schedule'].map(type => (
                        <button key={type} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${type === 'Event' ? 'bg-[#3b4b5f] text-[#c2e7ff]' : 'text-[#e8eaed] hover:bg-[#3c4043]'}`}>
                          {type}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-5">
                      {/* Date & Time Row */}
                      <div className="flex items-center gap-4 text-sm">
                        <Clock size={20} className="text-[#9aa0a6]" />
                        <div className="flex items-center gap-2 flex-wrap">
                          <button className="px-3 py-1.5 bg-[#3c4043] hover:bg-[#4a4d51] rounded-md transition-colors border-2 border-[#8ab4f8]">{form.date}</button>
                          <button className="px-3 py-1.5 bg-[#3c4043] hover:bg-[#4a4d51] rounded-md transition-colors border-2 border-[#8ab4f8]">{form.startTime}</button>
                          <span className="text-[#9aa0a6]"> – </span>
                          <button className="px-3 py-1.5 bg-[#3c4043] hover:bg-[#4a4d51] rounded-md transition-colors border-2 border-[#8ab4f8]">{form.endTime}</button>
                        </div>
                      </div>

                      {/* Recurrence Dropdown */}
                      <div className="pl-9 space-y-2">
                        <div className="flex flex-col gap-2">
                          <button className="flex items-center justify-between w-full px-3 py-2 bg-[#3c4043] border border-[#8ab4f8] rounded-md text-sm">
                            {form.repeat}
                            <ChevronRight size={14} className="rotate-90 opacity-60" />
                          </button>
                          <div className="text-xs text-[#8ab4f8] font-medium px-1 flex items-center gap-2">
                             <Check size={12} />
                             Ends after {form.endAfter} occurrences
                          </div>
                        </div>
                      </div>

                      {/* Guests */}
                      <div className="flex items-center gap-4 text-sm text-[#e8eaed]">
                        <Users size={20} className="text-[#9aa0a6]" />
                        <span className="text-[#9aa0a6]">Add guests</span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-4 text-sm text-[#e8eaed]">
                        <MapPin size={20} className="text-[#9aa0a6]" />
                        <span className="text-[#9aa0a6]">Add location</span>
                      </div>

                      {/* Description / Agenda */}
                      <div className="flex items-start gap-4 text-sm text-[#e8eaed]">
                        <AlignLeft size={20} className="text-[#9aa0a6] mt-1" />
                        <div className="flex-1">
                          <textarea 
                            className="w-full h-32 bg-transparent border border-[#3c4043] rounded-md p-3 text-sm focus:border-[#8ab4f8] outline-none resize-none font-mono"
                            value={form.agenda}
                            onChange={(e) => setForm({...form, agenda: e.target.value})}
                          />
                        </div>
                      </div>

                      {/* Notifications & Color */}
                      <div className="flex items-start gap-4 text-sm text-[#e8eaed]">
                        <Bell size={20} className="text-[#9aa0a6] mt-1" />
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-5 h-5 rounded-full border border-white/20" style={{ backgroundColor: form.color }}></div>
                            <span className="text-xs text-[#9aa0a6]">Purple</span>
                          </div>
                          <div className="flex flex-col gap-2">
                            {form.notifications.map((notif, idx) => (
                              <div key={idx} className="flex items-center gap-2 text-xs text-[#8ab4f8] bg-[#3c4043]/50 px-3 py-1.5 rounded-md border border-[#3c4043]">
                                {notif.type === 'email' ? <Paperclip size={14} /> : <Bell size={14} />}
                                <span className="capitalize">{notif.type}</span> {notif.time} before
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Owner */}
                      <div className="flex items-start gap-4 text-sm text-[#e8eaed]">
                        <CalendarIcon size={20} className="text-[#9aa0a6] mt-1" />
                        <div className="flex flex-col">
                           <div className="flex items-center gap-2">
                             <span>{userName.first} {userName.last}</span>
                             <div className="w-3 h-3 rounded-full bg-[#039be5]"></div>
                           </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="flex justify-end gap-3 p-4 px-8 border-t border-[#3c4043]">
                    <button className="px-4 py-2 text-sm font-medium text-[#8ab4f8] hover:bg-[#3c4043] rounded-md transition-colors">More options</button>
                    <button 
                      onClick={() => setShowModal(false)} 
                      className="px-8 py-2 bg-[#8ab4f8] text-[#202124] text-sm font-bold rounded-full hover:bg-blue-300 transition-all shadow-lg active:scale-95"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar Icons */}
        <aside className="w-14 border-l border-[#3c4043] bg-[#1f1f1f] flex flex-col items-center py-4 gap-6 shrink-0 no-print">
          <button className="p-2 hover:bg-[#3c4043] rounded-full"><img src="https://upload.wikimedia.org/wikipedia/commons/e/e5/Google_Keep_icon_%282020%29.svg" className="w-5 h-5" alt="Keep" /></button>
          <button className="p-2 hover:bg-[#3c4043] rounded-full"><img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/Google_Tasks_2021.svg" className="w-5 h-5" alt="Tasks" /></button>
          <button className="p-2 hover:bg-[#3c4043] rounded-full"><img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Google_Contacts_icon.svg" className="w-5 h-5" alt="Contacts" /></button>
          <button className="p-2 hover:bg-[#3c4043] rounded-full text-[#9aa0a6]"><Plus size={20} /></button>
        </aside>
      </div>

      <div className="text-center p-4 bg-[#8ab4f8]/10 rounded-xl border border-[#8ab4f8]/20 text-[#8ab4f8] text-sm">
        Simulation for: <span className="font-bold">{userName.first} {userName.last}</span> • Team Meeting Recurrence Task
      </div>
    </div>
  );
};

export default CalendarSimulator;
