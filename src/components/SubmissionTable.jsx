import React, { useState, useMemo } from 'react';
import { Search, Download, Trash2, Eye, Filter } from 'lucide-react';

export default function SubmissionTable({ submissions, onDelete, onRowClick }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const format = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;

  const filtered = useMemo(() => (
    submissions.filter(s => {
      const matchSearch = !search ||
        s.name?.toLowerCase().includes(search.toLowerCase()) ||
        s.registerNo?.toLowerCase().includes(search.toLowerCase()) ||
        s.question?.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || s.status === statusFilter;
      return matchSearch && matchStatus;
    })
  ), [submissions, search, statusFilter]);

  const exportCSV = () => {
    const headers = ['Name', 'Register No', 'Question', 'Time', 'Status', 'Submitted'];
    const rows = filtered.map(s => [
      s.name, s.registerNo, s.question,
      format(s.time), s.status,
      new Date(s.timestamp).toLocaleString()
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codequest_submissions_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const inputCls = "bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600 focus:border-blue-500 focus:outline-none rounded-lg pl-9 pr-3 py-2 text-sm w-full placeholder-gray-400 dark:placeholder-gray-500 transition";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, register no, or question..." className={inputCls} />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-gray-400" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-sm focus:outline-none">
            <option value="all">All Status</option>
            <option value="Pass">Pass Only</option>
            <option value="Fail">Fail Only</option>
          </select>
        </div>
        <button onClick={exportCSV} className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition shadow-sm">
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="text-xs text-gray-400 mb-2">Showing {filtered.length} of {submissions.length} submissions</div>

      <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700/80">
            <tr>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">#</th>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Name</th>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Reg No</th>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Question</th>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Time</th>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Status</th>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Submitted</th>
              <th className="p-3 font-semibold text-gray-700 dark:text-gray-200">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="8" className="p-8 text-center text-gray-400">No submissions found</td></tr>
            ) : filtered.map((s, idx) => (
              <tr key={s.id} className="border-b border-gray-100 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/30 cursor-pointer transition-colors" onClick={() => onRowClick?.(s)}>
                <td className="p-3 text-gray-400 font-mono">{idx + 1}</td>
                <td className="p-3 font-medium text-gray-900 dark:text-white">{s.name}</td>
                <td className="p-3 font-mono text-gray-600 dark:text-gray-300">{s.registerNo}</td>
                <td className="p-3 text-gray-700 dark:text-gray-300">{s.question}</td>
                <td className="p-3 font-mono text-gray-700 dark:text-gray-300">{format(s.time)}</td>
                <td className="p-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    s.status === 'Pass'
                      ? 'bg-green-100 text-green-700 border border-green-200 dark:bg-green-500/20 dark:text-green-400 dark:border-green-500/30'
                      : 'bg-red-100 text-red-700 border border-red-200 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30'
                  }`}>{s.status}</span>
                </td>
                <td className="p-3 text-sm text-gray-500 dark:text-gray-400">{new Date(s.timestamp).toLocaleString()}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); onRowClick?.(s); }} className="text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 p-1 transition" title="View details">
                      <Eye size={16} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); onDelete(s.id); }} className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 p-1 transition" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
