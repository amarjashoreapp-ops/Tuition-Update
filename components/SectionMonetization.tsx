
import React from 'react';
import { DollarSign, Zap, Star } from 'lucide-react';

const SectionMonetization: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="bg-amber-100 w-12 h-12 rounded-2xl flex items-center justify-center">
            <Star className="text-amber-600" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Pro Membership (Tutors)</h3>
            <p className="text-slate-500 mt-2">Billed monthly (e.g., ৳499/mo) or via point system.</p>
          </div>
          <ul className="space-y-3">
            {[
              '2-Hour Early Access to new job posts.',
              'Unlimited Applications per day.',
              'Highlighted Profile in Guardian searches.',
              'Exclusive badge on profile.'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                <Zap size={16} className="text-amber-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="bg-blue-100 w-12 h-12 rounded-2xl flex items-center justify-center">
            <DollarSign className="text-blue-600" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">Commission Model</h3>
            <p className="text-slate-500 mt-2">Transaction-based fee after successful hiring.</p>
          </div>
          <ul className="space-y-3">
            {[
              'One-time match fee (e.g., ৳500) paid by Tutor.',
              'Security deposit held in Escrow (optional).',
              'Guardian "Premium Posting" for urgent hires.',
              'Featured Ads for Coaching Centers.'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-600 text-sm">
                <Zap size={16} className="text-blue-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SectionMonetization;
