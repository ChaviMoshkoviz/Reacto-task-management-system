import React from 'react';
import { Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';

export default function Dashboard({ 
  tasks, 
  setTasks, 
  activeTaskId, 
  setActiveTaskId, 
  seconds, 
  setSeconds, 
  isRunning, 
  setIsRunning 
}) {
  const activeTask = tasks.find(t => t.id === activeTaskId);
  
  // חישוב התקדמות באחוזים
  const progress = activeTask 
    ? Math.min(100, ((activeTask.actualTime || 0) / activeTask.estimatedTime) * 100) 
    : 0;

  // פונקציה לסיום המשימה ישירות מהדאשבורד
  const completeTask = () => {
    if (!activeTaskId) return;
    
    setTasks(prev => prev.map(t => 
      t.id === activeTaskId ? { ...t, status: 'Done' } : t
    ));
    
    // איפוס הטיימר והבחירה לאחר הסיום
    setIsRunning(false);
    setActiveTaskId(null);
    setSeconds(0);
    
    alert("כל הכבוד! המשימה הושלמה ונוספה לסטטיסטיקה.");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-right" dir="rtl">
      <div className="bg-white dark:bg-slate-800 p-10 rounded-[3rem] shadow-2xl border-t-8 border-blue-600 text-center">
        {/* תצוגת הזמן */}
        <div className="text-8xl font-black text-blue-600 mb-4 font-mono tracking-tighter">
          {Math.floor(seconds / 60).toString().padStart(2, '0')}:{(seconds % 60).toString().padStart(2, '0')}
        </div>
        
        <p className="text-2xl font-black text-slate-700 dark:text-white mb-6">
          {activeTask ? activeTask.title : 'בחר משימה לביצוע מהרשימה'}
        </p>
        
        {activeTask && (
          <div className="max-w-md mx-auto mb-10 space-y-2">
            <div className="flex justify-between text-xs font-black text-slate-400">
              <span>התקדמות: {Math.round(progress)}%</span>
              <span>יעד: {activeTask.estimatedTime} דק'</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-4 rounded-full overflow-hidden border dark:border-slate-600">
              <div 
                className="bg-gradient-to-l from-blue-600 to-cyan-400 h-full transition-all duration-500" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
        )}

        <div className="flex justify-center items-center gap-6">
          {/* כפתור איפוס */}
          <button 
            onClick={() => {setSeconds(0); setIsRunning(false)}} 
            className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 flex items-center justify-center hover:bg-slate-200 transition-all"
            title="איפוס זמן"
          >
            <RotateCcw size={24}/>
          </button>

          {/* כפתור הפעלה/עצירה */}
          <button 
            onClick={() => setIsRunning(!isRunning)} 
            disabled={!activeTaskId} 
            className="bg-blue-600 text-white w-24 h-24 rounded-full flex items-center justify-center shadow-xl shadow-blue-200 dark:shadow-none disabled:opacity-20 transition-transform active:scale-95"
          >
            {isRunning ? <Pause size={40}/> : <Play size={40} className="mr-1"/>}
          </button>

          {/* כפתור סיום משימה - חדש! */}
          <button 
            onClick={completeTask} 
            disabled={!activeTaskId}
            className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all disabled:opacity-20"
            title="סמן כבוצע וסיים"
          >
            <CheckCircle size={32}/>
          </button>
        </div>
      </div>

      {/* רשימת המשימות הפעילות לבחירה */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.filter(t => t.status !== 'Done').map(t => (
          <button 
            key={t.id} 
            onClick={() => {setActiveTaskId(t.id); setSeconds(0); setIsRunning(false);}} 
            className={`p-6 rounded-[2rem] border-2 text-right transition-all hover:scale-[1.02] ${
              activeTaskId === t.id 
              ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-lg' 
              : 'border-transparent bg-white dark:bg-slate-800 shadow-sm'
            }`}
          >
            <h4 className="font-black text-lg dark:text-white">{t.title}</h4>
            <div className="text-xs font-bold text-slate-400 mt-1">
              יעד: {t.estimatedTime} דקות
            </div>
          </button>
        ))}
        
        {tasks.filter(t => t.status !== 'Done').length === 0 && (
          <div className="col-span-full p-10 text-center bg-slate-100 dark:bg-slate-800/50 rounded-[2rem] border-2 border-dashed border-slate-300">
            <p className="text-slate-500 font-bold italic text-lg">אין משימות פעילות. הוסף משימה חדשה בלשונית "משימות".</p>
          </div>
        )}
      </div>
    </div>
  );
}