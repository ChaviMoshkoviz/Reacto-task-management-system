import React, { useState } from 'react';
import { X, Play, Trash2 } from 'lucide-react';

export default function CalendarView({ tasks, setTimeBlocks, timeBlocks, setView, setTasks, setActiveTaskId }) {
  const [selectedId, setSelectedId] = useState(null);
  const [modalTask, setModalTask] = useState(null);

  // סינון: רק משימות שלא שובצו וגם לא הסתיימו
  const unassigned = tasks.filter(t => !timeBlocks.some(b => b.taskId === t.id) && t.status !== 'Done');

  // לוגיקה חשובה: רק בלוקים שהמשימה שלהם עדיין לא בסטטוס "Done" יוצגו בלוח
  const activeBlocks = timeBlocks.filter(block => {
    const task = tasks.find(t => t.id === block.taskId);
    return task && task.status !== 'Done';
  });

  const addBlock = (day, hour) => {
    if (!selectedId) return;
    setTimeBlocks([...timeBlocks, { id: Date.now(), taskId: selectedId, day, hour }]);
    setSelectedId(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative" dir="rtl">
      <div className="bg-white p-6 rounded-[2rem] shadow-lg border-r-8 border-purple-500 h-fit">
        <h3 className="font-bold mb-4">שיבוץ משימות</h3>
        <div className="space-y-2">
          {unassigned.map(t => (
            <button key={t.id} onClick={() => setSelectedId(t.id)} className={`w-full p-3 rounded-xl text-right text-sm ${selectedId === t.id ? 'bg-purple-600 text-white' : 'bg-slate-50'}`}>
              {t.title}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-3 bg-white rounded-[2rem] shadow-xl overflow-x-auto border">
        <table className="w-full border-collapse">
          <thead><tr className="bg-slate-50">{['זמן', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'].map(d => <th key={d} className="p-2 border text-xs">{d}</th>)}</tr></thead>
          <tbody>
            {Array.from({ length: 10 }, (_, i) => i + 8).map(h => (
              <tr key={h}>
                <td className="p-2 border text-center text-[10px] font-mono">{h}:00</td>
                {['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'].map(day => {
                  const block = activeBlocks.find(b => b.day === day && b.hour === h);
                  const task = block ? tasks.find(t => t.id === block.taskId) : null;
                  return (
                    <td key={day} onClick={() => !block && addBlock(day, h)} className="p-1 border h-16 min-w-[80px] cursor-pointer hover:bg-slate-50">
                      {block && (
                        <div onClick={(e) => { e.stopPropagation(); setModalTask(task); }} className="bg-blue-500 text-white p-2 rounded-lg text-[10px] font-bold h-full shadow-sm">
                          {task?.title}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalTask && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-sm w-full shadow-2xl text-right">
            <h3 className="text-xl font-black mb-6">{modalTask.title}</h3>
            <div className="grid grid-cols-1 gap-3">
              <button onClick={() => { setActiveTaskId(modalTask.id); setView('dashboard'); setModalTask(null); }} className="flex items-center justify-center gap-2 p-4 bg-blue-600 text-white rounded-2xl font-bold">
                <Play size={18}/> התחל עכשיו
              </button>
              <button onClick={() => { 
                setTasks(tasks.map(t => t.id === modalTask.id ? {...t, status: 'Done'} : t));
                setModalTask(null);
              }} className="p-4 bg-green-50 text-green-600 rounded-2xl font-bold">סמן כבוצע (יימחק מהלוח)</button>
              <button onClick={() => setModalTask(null)} className="p-2 text-slate-400">סגור</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}