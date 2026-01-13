
import React from 'react';
import { UserCheck, Briefcase, ShieldAlert, GraduationCap, LayoutDashboard } from 'lucide-react';

const SectionFeatures: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Tutor Side */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-blue-600">
            <GraduationCap size={24} />
            <h2 className="text-xl font-bold">For Tutors</h2>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {[
              { title: 'OTP-based Login', desc: 'Secure login via local BD numbers (+880).', icon: <ShieldAlert className="text-orange-500" /> },
              { title: 'Verified Profile', desc: 'SSC/HSC details, University, Background, and NID upload.', icon: <UserCheck className="text-blue-500" /> },
              { title: 'Dynamic Dashboard', desc: 'Apply for tuitions, track status, and view badges.', icon: <LayoutDashboard className="text-emerald-500" /> },
              { title: 'Location Preferences', desc: 'Set Thana/Area to get relevant proximity alerts.', icon: <Briefcase className="text-purple-500" /> },
            ].map((f, i) => (
              <div key={i} className="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                <div className="flex gap-4">
                  <div className="mt-1">{f.icon}</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{f.title}</h4>
                    <p className="text-sm text-slate-500">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guardian Side */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-indigo-600">
            <UserCheck size={24} />
            <h2 className="text-xl font-bold">For Guardians</h2>
          </div>
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {[
              { title: 'Easy Job Post', desc: 'Post requirements in 60 seconds (Class, Medium, Subjects).', icon: <Briefcase className="text-indigo-500" /> },
              { title: 'Smart Search Engine', desc: 'Filter by University (BUET, DU), Experience, and Gender.', icon: <LayoutDashboard className="text-pink-500" /> },
              { title: 'Verified Tutor Profiles', desc: 'View education history and ratings with trust badges.', icon: <ShieldAlert className="text-teal-500" /> },
              { title: 'Secure Communication', desc: 'In-app messaging to negotiate without sharing numbers.', icon: <LayoutDashboard className="text-blue-500" /> },
            ].map((f, i) => (
              <div key={i} className="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                <div className="flex gap-4">
                  <div className="mt-1">{f.icon}</div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{f.title}</h4>
                    <p className="text-sm text-slate-500">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionFeatures;
