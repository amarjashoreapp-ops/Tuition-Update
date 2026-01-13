
import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';

const SectionRoadmap: React.FC = () => {
  const steps = [
    { title: 'Week 1-2: Foundations', tasks: ['UI/UX Design Mockups', 'Database Schema Setup', 'Firebase Auth Integration'], status: 'completed' },
    { title: 'Week 3-4: Core Development', tasks: ['Job Posting Engine', 'Search & Filtering Logic', 'Tutor Profile & Verification'], status: 'in-progress' },
    { title: 'Week 5-6: Advanced Features', tasks: ['Video Upload Integration', 'In-App Chat System', 'Map Geolocation implementation'], status: 'pending' },
    { title: 'Week 7-8: Polishing & Launch', tasks: ['Payment Gateway (SSLCommerz)', 'UAT Testing', 'App Store/Play Store Submission'], status: 'pending' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative">
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200"></div>
        <div className="space-y-12">
          {steps.map((step, i) => (
            <div key={i} className="relative flex gap-10 group">
              <div className={`
                z-10 w-12 h-12 rounded-full border-4 border-[#F8FAFC] flex items-center justify-center shrink-0
                ${step.status === 'completed' ? 'bg-emerald-500 text-white' : step.status === 'in-progress' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}
              `}>
                {step.status === 'completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </div>
              <div className="flex-1 pt-1">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{step.title}</h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {step.tasks.map((task, j) => (
                    <div key={j} className="bg-white p-3 rounded-xl border border-slate-200 text-sm text-slate-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
                      {task}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionRoadmap;
