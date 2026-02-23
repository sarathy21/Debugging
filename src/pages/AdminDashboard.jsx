import React, { useState, useMemo } from 'react';
import { doc, deleteDoc, writeBatch, collection, getDocs } from 'firebase/firestore';
import { db } from '../firebaseConfig.js';
import SubmissionTable from '../components/SubmissionTable.jsx';
import StudentDetailModal from '../components/StudentDetailModal.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { Plus, Trash2, LogOut, BarChart3, FileText, Trophy, ChevronDown, ChevronUp, Users, CheckCircle, XCircle, Clock } from 'lucide-react';

const TABS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'questions', label: 'Questions', icon: FileText },
  { id: 'submissions', label: 'Submissions', icon: Users },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
];

function StatCard({ icon: Icon, label, value, colorLight, colorDark, subtext }) {
  return (
    <div className="bg-white dark:bg-gray-800/60 rounded-xl p-5 border border-gray-200 dark:border-gray-700/50 shadow-sm transition-colors duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium">{label}</span>
        <div className={`p-2 rounded-lg ${colorLight} dark:${colorDark}`}><Icon size={18} /></div>
      </div>
      <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{value}</div>
      {subtext && <div className="text-xs text-gray-400 mt-1">{subtext}</div>}
    </div>
  );
}

export default function AdminDashboard({ questions, setQuestions, submissions, setSubmissions, onLogout }) {
  const [tab, setTab] = useState('overview');
  const [newQ, setNewQ] = useState({ title: '', description: '', difficulty: 'Easy', errorCode: '', expectedOutput: '', hint: '', bugPatterns: '', fixPatterns: '' });
  const [detail, setDetail] = useState(null);
  const [expandedQ, setExpandedQ] = useState(null);

  const stats = useMemo(() => {
    const total = submissions.length;
    const passed = submissions.filter(s => s.status === 'Pass').length;
    const failed = total - passed;
    const avgTime = total > 0 ? Math.round(submissions.reduce((a, s) => a + s.time, 0) / total) : 0;
    const passRate = total > 0 ? Math.round((passed / total) * 100) : 0;
    return { total, passed, failed, avgTime, passRate };
  }, [submissions]);

  const leaderboard = useMemo(() => (
    [...submissions].filter(s => s.status === 'Pass').sort((a, b) => a.time - b.time)
  ), [submissions]);

  const inputClass = "w-full bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 p-3 rounded-lg transition placeholder-gray-400 dark:placeholder-gray-500";

  const addQuestion = () => {
    if (!newQ.title.trim() || !newQ.errorCode.trim()) return alert('Title and Error Code are required');
    const q = {
      id: `Q${Date.now()}`,
      title: newQ.title.trim(),
      description: newQ.description.trim(),
      difficulty: newQ.difficulty,
      errorCode: newQ.errorCode,
      expectedOutput: newQ.expectedOutput.trim(),
      hint: newQ.hint.trim(),
      bugPatterns: newQ.bugPatterns.split(',').map(s => s.trim()).filter(Boolean),
      fixPatterns: newQ.fixPatterns.split(',').map(s => s.trim()).filter(Boolean),
    };
    const updated = [q, ...questions];
    setQuestions(updated);
    localStorage.setItem('cq_questions', JSON.stringify(updated));
    setNewQ({ title: '', description: '', difficulty: 'Easy', errorCode: '', expectedOutput: '', hint: '', bugPatterns: '', fixPatterns: '' });
  };

  const deleteQuestion = (id) => {
    if (!confirm('Delete this question?')) return;
    const updated = questions.filter(q => q.id !== id);
    setQuestions(updated);
    localStorage.setItem('cq_questions', JSON.stringify(updated));
  };

  const deleteSubmission = async (id) => {
    if (!confirm('Delete this submission?')) return;
    try {
      await deleteDoc(doc(db, 'submissions', id));
      // State will auto-update via onSnapshot listener in App.jsx
    } catch (err) {
      console.error('Failed to delete submission:', err);
      alert('Failed to delete submission.');
    }
  };

  const clearAllSubmissions = async () => {
    if (!confirm('Delete ALL submissions? This cannot be undone.')) return;
    try {
      const snapshot = await getDocs(collection(db, 'submissions'));
      const batch = writeBatch(db);
      snapshot.docs.forEach(d => batch.delete(d.ref));
      await batch.commit();
      // State will auto-update via onSnapshot listener in App.jsx
    } catch (err) {
      console.error('Failed to clear submissions:', err);
      alert('Failed to clear submissions.');
    }
  };

  const formatTime = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;

  const difficultyColor = (d) => ({
    Easy: 'bg-green-100 text-green-700 border-green-200 dark:bg-green-500/20 dark:text-green-400 dark:border-green-500/30',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-yellow-500/20 dark:text-yellow-400 dark:border-yellow-500/30',
    Hard: 'bg-red-100 text-red-700 border-red-200 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30',
  }[d] || 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700/50 sticky top-0 z-20 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">CodeQuest Debugging Event Manager</p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button onClick={onLogout} className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-white px-4 py-2 rounded-lg text-sm transition">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 flex gap-1">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm rounded-t-lg transition font-medium ${
                tab === t.id
                  ? 'bg-slate-50 dark:bg-gray-900 text-blue-600 dark:text-white border-t-2 border-blue-500'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/50'
              }`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              <StatCard icon={Users} label="Total Submissions" value={stats.total} colorLight="bg-blue-100 text-blue-600" colorDark="bg-blue-500/20 text-blue-400" />
              <StatCard icon={CheckCircle} label="Passed" value={stats.passed} colorLight="bg-green-100 text-green-600" colorDark="bg-green-500/20 text-green-400" />
              <StatCard icon={XCircle} label="Failed" value={stats.failed} colorLight="bg-red-100 text-red-600" colorDark="bg-red-500/20 text-red-400" />
              <StatCard icon={Trophy} label="Pass Rate" value={`${stats.passRate}%`} colorLight="bg-amber-100 text-amber-600" colorDark="bg-yellow-500/20 text-yellow-400" />
              <StatCard icon={Clock} label="Avg Time" value={formatTime(stats.avgTime)} colorLight="bg-purple-100 text-purple-600" colorDark="bg-purple-500/20 text-purple-400" />
            </div>

            <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 shadow-sm transition-colors duration-300">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                <Trophy size={20} className="text-amber-500" /> Top 5 Performers
              </h3>
              {leaderboard.length === 0 ? (
                <p className="text-gray-400 text-sm">No passed submissions yet.</p>
              ) : (
                <div className="space-y-2">
                  {leaderboard.slice(0, 5).map((s, i) => (
                    <div key={s.id} className="flex items-center gap-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg p-3 border border-gray-100 dark:border-transparent">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                        i === 0 ? 'bg-yellow-400 text-gray-900' : i === 1 ? 'bg-gray-300 text-gray-900' : i === 2 ? 'bg-amber-600 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                      }`}>{i + 1}</div>
                      <div className="flex-1"><span className="font-medium text-gray-900 dark:text-white">{s.name}</span> <span className="text-gray-400 text-sm ml-2">{s.registerNo}</span></div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{s.question}</div>
                      <div className="font-mono font-bold text-green-600 dark:text-green-400">{formatTime(s.time)}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* QUESTIONS TAB */}
        {tab === 'questions' && (
          <div>
            <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 mb-6 border border-gray-200 dark:border-gray-700/50 shadow-sm transition-colors duration-300">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white"><Plus size={20} /> Add New Question</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input value={newQ.title} onChange={(e) => setNewQ({...newQ, title: e.target.value})} placeholder="Question Title *" className={inputClass} />
                <select value={newQ.difficulty} onChange={(e) => setNewQ({...newQ, difficulty: e.target.value})} className={inputClass}>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <input value={newQ.description} onChange={(e) => setNewQ({...newQ, description: e.target.value})} placeholder="Description" className={`${inputClass} mb-3`} />
              <textarea value={newQ.errorCode} onChange={(e) => setNewQ({...newQ, errorCode: e.target.value})} placeholder="Error Code (C program with intentional bug) *" className={`${inputClass} mb-3 h-32 font-mono text-sm`} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                <input value={newQ.expectedOutput} onChange={(e) => setNewQ({...newQ, expectedOutput: e.target.value})} placeholder="Expected Output" className={inputClass} />
                <input value={newQ.hint} onChange={(e) => setNewQ({...newQ, hint: e.target.value})} placeholder="Hint (optional)" className={inputClass} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                <input value={newQ.bugPatterns} onChange={(e) => setNewQ({...newQ, bugPatterns: e.target.value})} placeholder="Bug Patterns (comma-sep, e.g. i > n)" className={`${inputClass} text-sm`} />
                <input value={newQ.fixPatterns} onChange={(e) => setNewQ({...newQ, fixPatterns: e.target.value})} placeholder="Fix Patterns (comma-sep, e.g. i <= n)" className={`${inputClass} text-sm`} />
              </div>
              <button onClick={addQuestion} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-semibold transition shadow-sm">
                <Plus size={18} /> Add Question
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 shadow-sm transition-colors duration-300">
              <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Questions ({questions.length})</h3>
              <div className="space-y-3">
                {questions.map(q => (
                  <div key={q.id} className="bg-gray-50 dark:bg-gray-700/30 rounded-lg border border-gray-200 dark:border-gray-700/50 overflow-hidden">
                    <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700/50 transition" onClick={() => setExpandedQ(expandedQ === q.id ? null : q.id)}>
                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${difficultyColor(q.difficulty)}`}>{q.difficulty || 'Easy'}</span>
                        <div>
                          <div className="font-bold text-gray-900 dark:text-white">{q.title}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{q.expectedOutput}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={(e) => { e.stopPropagation(); deleteQuestion(q.id); }} className="bg-red-50 dark:bg-red-600/20 hover:bg-red-100 dark:hover:bg-red-600/40 text-red-600 dark:text-red-400 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-sm transition">
                          <Trash2 size={14} /> Delete
                        </button>
                        {expandedQ === q.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                      </div>
                    </div>
                    {expandedQ === q.id && (
                      <div className="px-4 pb-4 space-y-3 border-t border-gray-200 dark:border-gray-700/30 pt-3">
                        <div><span className="text-gray-400 text-xs uppercase tracking-wider">Description</span><p className="text-gray-700 dark:text-gray-300 text-sm mt-1">{q.description || '—'}</p></div>
                        <div><span className="text-gray-400 text-xs uppercase tracking-wider">Error Code</span><pre className="bg-[#16213e] p-3 rounded-lg text-xs overflow-auto max-h-40 text-gray-200 font-mono mt-1 border border-gray-700/50">{q.errorCode}</pre></div>
                        <div className="grid grid-cols-2 gap-3">
                          <div><span className="text-gray-400 text-xs uppercase tracking-wider">Bug Patterns</span><p className="text-red-500 dark:text-red-400 text-sm font-mono mt-1">{(q.bugPatterns || []).join(', ') || '—'}</p></div>
                          <div><span className="text-gray-400 text-xs uppercase tracking-wider">Fix Patterns</span><p className="text-green-600 dark:text-green-400 text-sm font-mono mt-1">{(q.fixPatterns || []).join(', ') || '—'}</p></div>
                        </div>
                        {q.hint && <div><span className="text-gray-400 text-xs uppercase tracking-wider">Hint</span><p className="text-amber-700 dark:text-yellow-300 text-sm mt-1">{q.hint}</p></div>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUBMISSIONS TAB */}
        {tab === 'submissions' && (
          <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 shadow-sm transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Submissions ({submissions.length})</h3>
              {submissions.length > 0 && (
                <button onClick={clearAllSubmissions} className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm flex items-center gap-1 transition">
                  <Trash2 size={14} /> Clear All
                </button>
              )}
            </div>
            <SubmissionTable submissions={submissions} onDelete={deleteSubmission} onRowClick={(s) => setDetail(s)} />
          </div>
        )}

        {/* LEADERBOARD TAB */}
        {tab === 'leaderboard' && (
          <div className="bg-white dark:bg-gray-800/60 rounded-xl p-6 border border-gray-200 dark:border-gray-700/50 shadow-sm transition-colors duration-300">
            <div className="flex items-center gap-2 mb-6">
              <Trophy size={24} className="text-amber-500" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Leaderboard</h3>
              <span className="text-gray-400 text-sm ml-2">({leaderboard.length} passed)</span>
            </div>

            {leaderboard.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Trophy size={48} className="mx-auto mb-3 opacity-30" />
                <p>No passed submissions yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 dark:bg-gray-700/80">
                    <tr>
                      <th className="p-3 font-semibold w-16 text-gray-700 dark:text-gray-200">Rank</th>
                      <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Name</th>
                      <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Register No</th>
                      <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Question</th>
                      <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((s, i) => (
                      <tr key={s.id} className={`border-b border-gray-100 dark:border-gray-700/50 ${i < 3 ? 'bg-amber-50/50 dark:bg-gray-700/20' : 'hover:bg-gray-50 dark:hover:bg-gray-700/10'}`}>
                        <td className="p-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            i === 0 ? 'bg-yellow-400 text-gray-900' : i === 1 ? 'bg-gray-300 text-gray-900' : i === 2 ? 'bg-amber-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                          }`}>{i + 1}</div>
                        </td>
                        <td className="p-3 font-medium text-gray-900 dark:text-white">{s.name}</td>
                        <td className="p-3 font-mono text-gray-500 dark:text-gray-300">{s.registerNo}</td>
                        <td className="p-3 text-gray-600 dark:text-gray-300">{s.question}</td>
                        <td className="p-3 font-mono font-bold text-green-600 dark:text-green-400">{formatTime(s.time)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      <StudentDetailModal open={!!detail} onClose={() => setDetail(null)} submission={detail} />
    </div>
  );
}
