
import React from 'react';
import { Smartphone, Server, Database, Cloud } from 'lucide-react';

const SectionTech: React.FC = () => {
  const stacks = [
    {
      title: 'Frontend (Mobile)',
      icon: <Smartphone className="text-blue-500" />,
      choice: 'Flutter (Dart)',
      reason: 'Single codebase for iOS/Android, superior performance for map integration, and rapid UI development.',
      items: ['Riverpod/Bloc', 'Google Maps SDK', 'FCM (Notifications)']
    },
    {
      title: 'Backend',
      icon: <Server className="text-emerald-500" />,
      choice: 'Node.js (Express) + Firebase',
      reason: 'Firebase Auth for OTP. Real-time Firestore for chat. Cloud Functions for payment webhooks.',
      items: ['Firebase Auth', 'Firestore', 'Cloud Functions']
    },
    {
      title: 'Integrations',
      icon: <Cloud className="text-orange-500" />,
      choice: 'Third Party APIs',
      reason: 'Critical local integrations for Bangladesh market.',
      items: ['SSLCommerz/bKash', 'Local SMS Gateway (SSLWireless)', 'Cloudinary (Videos)']
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid md:grid-cols-3 gap-6">
        {stacks.map((stack, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center gap-3">
              {stack.icon}
              <h3 className="font-bold text-slate-800">{stack.title}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-tighter">Recommended</span>
                <p className="text-lg font-bold text-slate-900">{stack.choice}</p>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed italic">
                "{stack.reason}"
              </p>
              <div className="flex flex-wrap gap-2">
                {stack.items.map((item, j) => (
                  <span key={j} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionTech;
