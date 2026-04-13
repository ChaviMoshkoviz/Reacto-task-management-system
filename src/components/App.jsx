import React, { useState, useEffect } from 'react';
import { Layout, CheckSquare, Sun, Moon } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Tasks from './components/Tasks';

export default function App() {
  const [view, setView] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('focusFlowTasks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('focusFlowTasks', JSON.stringify(tasks));
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [tasks, darkMode]);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen flex font-sans transition-colors duration-300">
        
        {/* סיידבר בצד ימין (מתאים לעברית) */}
        <aside className="w-64 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 p-6 flex flex-col order-last" dir="rtl">
          <h1 className="text-2xl font-black text-blue-600 mb-10 tracking-tight">FocusFlow</h1>
          <nav className="space-y-4 flex-1">
            <button 
              onClick={() => setView('dashboard')} 
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              <Layout size={20} /> <span className="font-bold">דאשבורד</span>
            </button>
            <button 
              onClick={() => setView('tasks')} 
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'tasks' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              <CheckSquare size={20} /> <span className="font-bold">משימות</span>
            </button>
          </nav>
          
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all mt-auto"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span>{darkMode ? 'מצב יום' : 'מצב לילה'}</span>
          </button>
        </aside>

        {/* תוכן מרכזי */}
        <main className="flex-1 p-10 overflow-y-auto text-right" dir="rtl">
          <header className="mb-10">
            <h2 className="text-4xl font-black">
              {view === 'dashboard' ? 'סקירה כללית' : 'ניהול משימות'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">ברוך הבא! הנה המשימות שלך להיום.</p>
          </header>
          
          {view === 'dashboard' ? <Dashboard tasks={tasks} /> : <Tasks tasks={tasks} setTasks={setTasks} />}
        </main>
      </div>
    </div>
  );
}