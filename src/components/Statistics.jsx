import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, PieChart, Pie, Legend 
} from 'recharts';

export default function Statistics({ tasks = [] }) {
  // צבעים מורחבים לסטטוסים החדשים
  const COLORS = {
    done: '#10b981',      // ירוק - בוצע
    overtime: '#f43f5e',  // אדום - חריגת זמן
    pending: '#3b82f6',   // כחול - בתהליך/ממתין
    failed: '#64748b'     // אפור - לא בוצע
  };

  // 1. עיבוד נתונים לגרף עמודות (זמן מוקצב מול בפועל)
  const comparisonData = tasks.map(t => ({
    name: t.title.length > 8 ? t.title.substring(0, 8) + '..' : t.title,
    מוקצב: Number(t.estimatedTime) || 0,
    בפועל: parseFloat((t.actualTime || 0).toFixed(2)),
    // זיהוי ויזואלי לחריגה
    isOvertime: (t.actualTime || 0) > (t.estimatedTime || 0)
  })).slice(-6);

  // 2. עיבוד נתונים לגרף עוגה מורחב (כולל "לא בוצע" ו"חריגת זמן")
  const statusData = [
    { 
      name: 'בוצע בזמן ✅', 
      value: tasks.filter(t => t.status === 'Done' && (t.actualTime || 0) <= (t.estimatedTime || 0)).length,
      color: COLORS.done 
    },
    { 
      name: 'חריגת זמן ⚠️', 
      value: tasks.filter(t => (t.actualTime || 0) > (t.estimatedTime || 0)).length,
      color: COLORS.overtime 
    },
    { 
      name: 'בתהליך/ממתין ⏳', 
      value: tasks.filter(t => t.status !== 'Done' && (t.actualTime || 0) <= (t.estimatedTime || 0)).length,
      color: COLORS.pending 
    },
    { 
      name: 'לא בוצע ❌', 
      value: tasks.filter(t => t.status === 'Failed').length, // בהנחה שהוספת כפתור "ביטול/נכשל"
      color: COLORS.failed 
    }
  ].filter(d => d.value > 0);

  // חישוב משימות שחרגו מהזמן
  const overtimeTasksCount = tasks.filter(t => (t.actualTime || 0) > (t.estimatedTime || 0)).length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-right px-4 pb-12" dir="rtl">
      
      <div className="border-r-8 border-rose-500 pr-4">
        <h2 className="text-3xl font-black text-slate-800">ניתוח עומק וביצועים</h2>
        <p className="text-slate-500 font-bold italic text-sm">מעקב אחר חריגות זמן ועמידה ביעדים</p>
      </div>

      {/* כרטיסי סיכום מורחבים */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-[2rem] shadow-lg border-b-4 border-emerald-500">
          <p className="text-slate-400 text-xs font-bold mb-1">בוצעו בהצלחה</p>
          <p className="text-3xl font-black text-emerald-600">{tasks.filter(t => t.status === 'Done').length}</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-lg border-b-4 border-rose-500">
          <p className="text-slate-400 text-xs font-bold mb-1">חריגות זמן (Overtime)</p>
          <p className="text-3xl font-black text-rose-600">{overtimeTasksCount}</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-lg border-b-4 border-slate-400">
          <p className="text-slate-400 text-xs font-bold mb-1">זמן עבודה כולל</p>
          <p className="text-3xl font-black text-slate-700">{tasks.reduce((s, t) => s + (t.actualTime || 0), 0).toFixed(1)} <span className="text-sm">דק'</span></p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* גרף עמודות עם התרעת חריגה */}
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50 min-h-[450px] flex flex-col">
          <h3 className="text-lg font-black mb-6 text-slate-700 underline decoration-rose-200 decoration-4">השוואת זמנים למשימה</h3>
          <div className="flex-1 w-full" style={{ minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 'bold'}} />
                <YAxis />
                <Tooltip contentStyle={{borderRadius: '15px', border: 'none', textAlign: 'right'}} />
                <Legend />
                <Bar dataKey="מוקצב" fill="#e2e8f0" name="זמן יעד" radius={[4, 4, 0, 0]} />
                <Bar dataKey="בפועל" name="ביצוע בפועל" radius={[4, 4, 0, 0]}>
                  {comparisonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.isOvertime ? COLORS.overtime : COLORS.done} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-slate-400 mt-4">* עמודה אדומה מציינת חריגה מהזמן שהוגדר</p>
        </div>

        {/* גרף עוגה מורחב */}
        <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50 min-h-[450px] flex flex-col items-center">
          <h3 className="text-lg font-black mb-6 self-start text-slate-700 underline decoration-blue-200 decoration-4">פילוח סטטוסים חכם</h3>
          <div className="flex-1 w-full" style={{ minHeight: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}