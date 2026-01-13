
import React from 'react';
import { Target, Flag, Globe } from 'lucide-react';

const SectionOverview: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Target className="text-blue-600" size={32} />
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Executive Summary</h1>
        </div>
        <p className="text-lg text-slate-600 leading-relaxed mb-6">
          <strong>Tuition Update</strong> is a mission-driven mobile platform designed to digitize the informal tuition market in Bangladesh. It addresses the friction between university students looking for part-time income and parents seeking quality education for their children.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
              <Flag size={18} /> The Problem
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Highly manual recruitment via Facebook groups and unauthorized brokers. Lack of trust, verified credentials, and secure communication channels leads to safety concerns for both parties.
            </p>
          </div>
          <div className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-100">
            <h3 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
              <Globe size={18} /> The Solution
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A centralized marketplace with verified profiles (NID/ID integration), location-aware matching, and a video-first approach to showcase tutor charisma and fluency.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: 'Primary Language', val: 'Bangla & English' },
          { label: 'Market Focus', val: 'Dhaka, Ctg, Sylhet' },
          { label: 'Target Users', val: 'Uni Students & Parents' },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
            <p className="text-lg font-bold text-slate-800">{item.val}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionOverview;
