import React, { useState } from 'react';

export default function QuestionManager({ questions = [], setQuestions }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ id: '', title: '', initialCode: '', expectedOutput: '', checks: '' });

  const startAdd = () => {
    setEditing(null);
    setForm({ id: `Q${Date.now()}`, title: '', initialCode: '', expectedOutput: '', checks: '' });
  };

  const startEdit = (q) => {
    setEditing(q.id);
    setForm({ id: q.id, title: q.title, initialCode: q.initialCode, expectedOutput: q.expectedOutput, checks: (q.checks || []).join(',') });
  };

  const save = () => {
    const newQ = { ...form, checks: form.checks.split(',').map(s => s.trim()).filter(Boolean) };
    const others = questions.filter(x => x.id !== newQ.id);
    setQuestions([newQ, ...others]);
    setEditing(null);
  };

  const remove = (id) => {
    if (!confirm('Delete question?')) return;
    setQuestions(questions.filter(q => q.id !== id));
  };

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <button onClick={startAdd} className="bg-blue-600 px-3 py-1 rounded">Add Question</button>
      </div>

      {editing !== null && (
        <div className="bg-gray-900 p-3 rounded mb-3">
          <div className="mb-2">
            <label className="text-sm text-gray-400 block">ID</label>
            <input value={form.id} onChange={e => setForm({...form, id: e.target.value})} className="w-full bg-gray-800 p-2 rounded" />
          </div>
          <div className="mb-2">
            <label className="text-sm text-gray-400 block">Title</label>
            <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full bg-gray-800 p-2 rounded" />
          </div>
          <div className="mb-2">
            <label className="text-sm text-gray-400 block">Initial Code</label>
            <textarea value={form.initialCode} onChange={e => setForm({...form, initialCode: e.target.value})} className="w-full bg-gray-800 p-2 rounded h-32" />
          </div>
          <div className="mb-2">
            <label className="text-sm text-gray-400 block">Expected Output</label>
            <input value={form.expectedOutput} onChange={e => setForm({...form, expectedOutput: e.target.value})} className="w-full bg-gray-800 p-2 rounded" />
          </div>
          <div className="mb-2">
            <label className="text-sm text-gray-400 block">Checks (comma separated substrings to detect fixes)</label>
            <input value={form.checks} onChange={e => setForm({...form, checks: e.target.value})} className="w-full bg-gray-800 p-2 rounded" />
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="bg-green-600 px-3 py-1 rounded">Save</button>
            <button onClick={() => setEditing(null)} className="bg-gray-600 px-3 py-1 rounded">Cancel</button>
          </div>
        </div>
      )}

      <div className="overflow-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-700 text-gray-300">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Title</th>
              <th className="p-2">Checks</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map(q => (
              <tr key={q.id} className="border-b border-gray-700">
                <td className="p-2 font-mono">{q.id}</td>
                <td className="p-2">{q.title}</td>
                <td className="p-2 font-mono text-sm">{(q.checks || []).join(', ')}</td>
                <td className="p-2">
                  <button onClick={() => startEdit(q)} className="bg-blue-600 px-2 py-1 rounded mr-2">Edit</button>
                  <button onClick={() => remove(q.id)} className="bg-red-600 px-2 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
