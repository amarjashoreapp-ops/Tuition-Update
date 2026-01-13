
import React from 'react';
import { USPs } from '../constants';

const SectionUSP: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">Unique Selling Propositions</h1>
        <p className="text-slate-500">How we differentiate from existing informal groups and outdated websites.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {USPs.map((usp, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-lg shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300">
            <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
              {/* Fix: Added <any> to React.ReactElement to allow passing the size prop during cloning */}
              {React.cloneElement(usp.icon as React.ReactElement<any>, { size: 32 })}
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">{usp.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{usp.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-indigo-900 rounded-[2.5rem] p-10 text-white flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-4">
          <h2 className="text-2xl font-bold">Privacy-First Communication</h2>
          <p className="opacity-80 leading-relaxed">
            In the local market, female tutors often face harassment when their numbers are public. Our system hides contact details until a mutual match is confirmed, acting as a buffer for professional safety.
          </p>
          <div className="flex gap-4 pt-4">
            <div className="px-4 py-2 bg-indigo-800 rounded-full text-xs font-semibold uppercase tracking-wider">End-to-End Encryption</div>
            <div className="px-4 py-2 bg-indigo-800 rounded-full text-xs font-semibold uppercase tracking-wider">Anti-Harassment Filter</div>
          </div>
        </div>
        <div className="w-full md:w-64 bg-indigo-800 rounded-2xl h-40 flex items-center justify-center border border-indigo-700/50">
           <p className="text-indigo-400 font-mono text-xs">Chat Interface Mock</p>
        </div>
      </div>
    </div>
  );
};

export default SectionUSP;
