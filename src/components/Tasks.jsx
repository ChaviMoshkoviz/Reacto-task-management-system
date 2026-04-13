import React, { useState } from 'react';
import { Plus, Trash2, Clock, CheckCircle2, AlertCircle, Circle } from 'lucide-react';

export default function Tasks({ tasks, setTasks }) {
  const [title, setTitle] = useState('');
  const [allocatedMinutes, setAllocatedMinutes] = useState(30);

  const addTask = (e) => {
    e.preventDefault();
    const mins = parseInt(allocatedMinutes);
    
    if (!title.trim()) return alert("נא להזין שם למשימה");
    if (isNaN(mins) || mins <= 0) return alert("זמן המשימה חייב להיות לפחות דקה אחת (לא 0 ולא מספר שלילי)");

    const newTask = {
      id: Date.now(),
      title,
      estimatedTime: mins,
      actualTime: 0,
      status: 'Todo',
      createdAt: new Date().toLocaleDateString('he-IL')
    };

    setTasks([...tasks, newTask]);
    setTitle('');
    setAllocatedMinutes(30);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-700 text-right" dir="rtl">
      {/* כותרת העמוד */}
      <header className="relative">
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">ניהול משימות</h2>
        <div className="absolute -bottom-2 right-0 w-20 h-2 bg-blue-600 rounded-full"></div>
      </header>

      {/* טופס הוספה מעוצב */}
      <section className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
        <form onSubmit={addTask} className="flex flex-wrap gap-6 items-end">
          <div className="flex-1 min-w-[280px]">
            <label className="block text-sm font-black text-slate-500 mb-3 mr-2">מה היעד הבא שלך?</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="לדוגמה: כתיבת דוח רבעוני..." 
              className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl p-4 transition-all outline-none font-bold text-slate-700 shadow-inner"
            />
          </div>
          
          <div className="w-40">
            <label className="block text-sm font-black text-slate-500 mb-3 mr-2 text-center">זמן מוקצב (דק')</label>
            <input 
              type="number" 
              min="1"
              value={allocatedMinutes} 
              onChange={(e) => setAllocatedMinutes(e.target.value)} 
              className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-500 focus:bg-white rounded-2xl p-4 transition-all outline-none font-black text-center text-blue-600 shadow-inner"
            />
          </div>

          <button 
            type="submit" 
            className="bg-blue-600 hover:bg-blue-700 text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={32} strokeWidth={3} />
          </button>
        </form>
      </section>

      {/* רשימת המשימות */}
      <section className="grid gap-5">
        {tasks.length > 0 ? (
          tasks.map(task => (
            <div 
              key={task.id} 
              className={`group bg-white p-6 rounded-[2rem] shadow-sm border-2 transition-all flex items-center justify-between ${
                task.status === 'Done' ? 'border-emerald-100 bg-emerald-50/30' : 'border-slate-50 hover:border-blue-100 hover:shadow-xl'
              }`}
            >
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl ${task.status === 'Done' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                  {task.status === 'Done' ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                </div>
                
                <div>
                  <h4 className={`text-xl font-black transition-all ${task.status === 'Done' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                      <Clock size={14} />
                      {task.estimatedTime} דקות
                    </span>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      נוצר ב: {task.createdAt}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {task.status === 'Done' ? (
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="p-4 text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors"
                    title="מחיקה סופית"
                  >
                    <Trash2 size={24} />
                  </button>
                ) : (
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-blue-400 text-xs font-bold italic">
                    <AlertCircle size={14} />
                    משימה פעילה
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-4 border-dashed border-slate-200">
            <p className="text-slate-400 font-black text-xl italic text-center">הרשימה ריקה... מה התוכניות שלך להיום?</p>
          </div>
        )}
      </section>
    </div>
  );
}