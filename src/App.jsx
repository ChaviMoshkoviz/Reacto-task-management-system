import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';
import CalendarView from './components/CalendarView';
import Statistics from './components/Statistics';
import { Layout, CheckSquare, Calendar, BarChart2 } from 'lucide-react';

export default function App() {
  const [view, setView] = useState('dashboard');
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('tasks') || '[]'));
  const [timeBlocks, setTimeBlocks] = useState(() => JSON.parse(localStorage.getItem('blocks') || '[]'));
  
  // ניהול טיימר גלובלי - כדי שלא יתאפס במעבר בין דפים
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('blocks', JSON.stringify(timeBlocks));
  }, [tasks, timeBlocks]);

  // לוגיקת הטיימר שרצה תמיד ברמת האפליקציה
  useEffect(() => {
    let interval;
    if (isRunning && activeTaskId) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
        setTasks(prev => prev.map(t => 
          t.id === activeTaskId ? { ...t, actualTime: (t.actualTime || 0) + (1/60) } : t
        ));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, activeTaskId]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row-reverse" dir="rtl">
      <nav className="w-full md:w-64 bg-white border-l p-6 flex flex-col gap-4 shadow-xl">
        <h1 className="text-2xl font-black text-blue-600 mb-8">FocusFlow</h1>
        <MenuBtn active={view === 'dashboard'} onClick={() => setView('dashboard')} icon={<Layout/>} label="דאשבורד" />
        <MenuBtn active={view === 'tasks'} onClick={() => setView('tasks')} icon={<CheckSquare/>} label="משימות" />
        <MenuBtn active={view === 'calendar'} onClick={() => setView('calendar')} icon={<Calendar/>} label="יומן" />
        <MenuBtn active={view === 'stats'} onClick={() => setView('stats')} icon={<BarChart2/>} label="סטטיסטיקה" />
      </nav>

      <main className="flex-1 p-6 overflow-y-auto">
        {view === 'dashboard' && (
          <Dashboard 
            tasks={tasks} 
            setTasks={setTasks} 
            activeTaskId={activeTaskId} 
            setActiveTaskId={setActiveTaskId} 
            seconds={seconds} 
            setSeconds={setSeconds} 
            isRunning={isRunning} 
            setIsRunning={setIsRunning} 
          />
        )}
        {view === 'tasks' && <Tasks tasks={tasks} setTasks={setTasks} />}
        {view === 'calendar' && (
          <CalendarView 
            tasks={tasks} 
            setTasks={setTasks} 
            timeBlocks={timeBlocks} 
            setTimeBlocks={setTimeBlocks} 
            setView={setView} 
            setActiveTaskId={setActiveTaskId}
          />
        )}
        {view === 'stats' && <Statistics tasks={tasks} />}
      </main>
    </div>
  );
}

function MenuBtn({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-3 p-4 rounded-2xl font-bold transition-all ${active ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}>
      {icon} <span>{label}</span>
    </button>
  );
}