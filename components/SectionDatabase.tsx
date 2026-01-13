
import React from 'react';
import { Database, Link2 } from 'lucide-react';

const SectionDatabase: React.FC = () => {
  const tables = [
    {
      name: 'Users',
      fields: ['id (PK)', 'phone', 'role', 'name', 'avatar', 'is_verified', 'created_at']
    },
    {
      name: 'Tutor_Profiles',
      fields: ['id (PK)', 'user_id (FK)', 'uni_name', 'edu_level', 'background', 'video_url', 'rating']
    },
    {
      name: 'Tuition_Posts',
      fields: ['id (PK)', 'guardian_id (FK)', 'class', 'subjects[]', 'salary', 'medium', 'location_point']
    },
    {
      name: 'Applications',
      fields: ['id (PK)', 'job_id (FK)', 'tutor_id (FK)', 'status', 'applied_at']
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white">
        <div className="flex items-center gap-3 mb-6">
          <Database className="text-blue-400" />
          <h2 className="text-2xl font-bold">Relational Data Structure</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {tables.map((table, i) => (
            <div key={i} className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
              <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-2">
                <span className="font-bold text-blue-400 uppercase tracking-widest text-xs">Table: {table.name}</span>
                <Link2 size={14} className="opacity-40" />
              </div>
              <ul className="space-y-2">
                {table.fields.map((field, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                    <code>{field}</code>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionDatabase;
