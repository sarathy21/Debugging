import React, { useState } from 'react';
import { User, Hash, Phone, Play } from 'lucide-react';

export default function StudentForm({ formData, setFormData, onStart }) {
  const [errors, setErrors] = useState({});
  const update = (k) => (e) => {
    setFormData(prev => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors(prev => ({ ...prev, [k]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.registerNo.trim()) e.registerNo = 'Register number is required';
    if (!formData.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phone.trim())) e.phone = 'Enter valid 10-digit phone';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleStart = () => { if (validate()) onStart(); };
  const handleKeyDown = (e) => { if (e.key === 'Enter') handleStart(); };

  const inputBase = (field) =>
    `w-full bg-gray-50 dark:bg-gray-700/50 text-gray-900 dark:text-white p-3 pl-11 rounded-lg border ${
      errors[field]
        ? 'border-red-400 dark:border-red-500 focus:ring-red-500/30'
        : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500'
    } focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-500/30 transition-all placeholder-gray-400 dark:placeholder-gray-400`;

  return (
    <div className="space-y-4">
      <div className="relative">
        <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={formData.name} onChange={update('name')} onKeyDown={handleKeyDown} placeholder="Full Name" className={inputBase('name')} />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>
      <div className="relative">
        <Hash size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={formData.registerNo} onChange={update('registerNo')} onKeyDown={handleKeyDown} placeholder="Register Number" className={inputBase('registerNo')} />
        {errors.registerNo && <p className="text-red-500 text-xs mt-1">{errors.registerNo}</p>}
      </div>
      <div className="relative">
        <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={formData.phone} onChange={update('phone')} onKeyDown={handleKeyDown} placeholder="Phone Number" className={inputBase('phone')} maxLength={10} />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>
      <button onClick={handleStart} className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-lg transition-all mt-6 flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 hover:shadow-blue-600/40">
        <Play size={20} /> Start Contest
      </button>
    </div>
  );
}
