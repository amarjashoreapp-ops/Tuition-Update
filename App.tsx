import React, { useState } from 'react';
import { PRD_SECTIONS } from './constants';
import { FileText, ChevronRight, Menu, X, Rocket } from 'lucide-react';
import SectionOverview from './components/SectionOverview';
import SectionFeatures from './components/SectionFeatures';
import SectionUSP from './components/SectionUSP';
import SectionTech from './components/SectionTech';
import SectionDatabase from './components/SectionDatabase';
import SectionMonetization from './components/SectionMonetization';
import SectionRoadmap from './components/SectionRoadmap';
import Prototype from './components/Prototype';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeSection) {
      case 'overview': return <SectionOverview />;
      case 'features': return <SectionFeatures />;
      case 'usp': return <SectionUSP />;
      case 'tech': return <SectionTech />;
      case 'database': return <SectionDatabase />;
      case 'monetization': return <SectionMonetization />;
      case 'roadmap': return <SectionRoadmap />;
      case 'prototype': return <Prototype />;
      default: return <SectionOverview />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-bangla">
      {/* Sidebar */}
      <aside className={`
        ${sidebarOpen ? 'w-72' : 'w-0'} 
        transition-all duration-300 bg-white border-r border-slate-200 flex flex-col z-20
      `}>
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Rocket size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-800 leading-tight">Tuition Update</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ডকুমেন্টেশন ও আর্কিটেকচার</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {PRD_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors
                ${activeSection === section.id 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              {section.icon}
              <span className="flex-1 text-left">{section.title}</span>
              {activeSection === section.id && <ChevronRight size={16} />}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-900 rounded-xl p-4 text-white">
            <p className="text-[10px] opacity-70 mb-1">প্রজেক্ট ম্যানেজার</p>
            <p className="text-sm font-semibold">লীড আর্কিটেক্ট হাব</p>
            <div className="mt-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-wider">হ্যান্ডওভারের জন্য প্রস্তুত</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h2 className="font-semibold text-slate-800">
              {PRD_SECTIONS.find(s => s.id === activeSection)?.title}
            </h2>
          </div>
          <div className="flex items-center gap-3">
             <span className="text-xs bg-slate-100 px-3 py-1 rounded-full font-medium text-slate-600">v1.0.0</span>
             <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm shadow-blue-200 transition-all flex items-center gap-2">
               <FileText size={16} />
               পিডিএফ ডাউনলোড
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#F8FAFC]">
          <div className="max-w-5xl mx-auto p-8">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;