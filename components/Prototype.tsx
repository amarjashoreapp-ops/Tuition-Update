import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Smartphone, Home, Search, PlusCircle, User, Bell, MapPin, 
  Star, ShieldCheck, ChevronRight, Clock, Filter, Check, 
  Video, ChevronLeft, FileText, BadgeCheck, AlertCircle,
  ArrowUpDown, Calendar, LayoutList, Briefcase, GraduationCap, Users,
  Upload, Play, Pause, XCircle, Loader2, Monitor
} from 'lucide-react';
import { getAIGeneratedJobs } from '../services/geminiService';

const Prototype: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedTutor, setSelectedTutor] = useState<any>(null);
  const [quickViewTutor, setQuickViewTutor] = useState<any>(null);
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filters State
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(false);
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [minExperience, setMinExperience] = useState(0);
  const [genderFilter, setGenderFilter] = useState('All');
  const [uniFilter, setUniFilter] = useState('All');
  
  const [docSortBy, setDocSortBy] = useState<'date' | 'status'>('status');
  
  // Video Resume Simulation
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [mockVideoUrl, setMockVideoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allTutors = [
    { 
      name: 'সাব্বির আহমেদ', 
      uni: 'বুয়েট (সিএসই)', 
      gender: 'Male',
      rate: 4.9, 
      experience: 4,
      img: 'https://picsum.photos/id/64/100/100', 
      isVerified: true, 
      isOnlineAvailable: true,
      videoResumeUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      bio: "বুয়েটে সিএসই শেষ বর্ষের ছাত্র। নবম-দ্বাদশ শ্রেণির উচ্চতর গণিত এবং পদার্থবিজ্ঞানে পারদর্শী।",
      docs: [
        { name: 'জাতীয় পরিচয়পত্র', status: 'Verified', date: '2023-08-12' },
        { name: 'ছাত্র আইডি কার্ড', status: 'Verified', date: '2023-08-15' },
        { name: 'এসএসসি সার্টিফিকেট', status: 'Verified', date: '2023-09-01' },
        { name: 'এইচএসসি সার্টিফিকেট', status: 'Verified', date: '2023-09-02' }
      ],
      approvalStage: 3,
    },
    { 
      name: 'ফারাহ তাসনিম', 
      uni: 'ঢাকা বিশ্ববিদ্যালয় (ইংরেজি)', 
      gender: 'Female',
      rate: 4.8, 
      experience: 5,
      img: 'https://picsum.photos/id/65/100/100', 
      isVerified: true, 
      isOnlineAvailable: true,
      videoResumeUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
      bio: "ঢাকা বিশ্ববিদ্যালয় থেকে ইংরেজি সাহিত্যে স্নাতক। ও/এ লেভেল ইংরেজি পড়ানোর ৫ বছরের অভিজ্ঞতা রয়েছে।",
      docs: [
        { name: 'জাতীয় পরিচয়পত্র', status: 'Verified', date: '2023-05-10' },
        { name: 'ছাত্র আইডি কার্ড', status: 'Verified', date: '2023-05-11' }
      ],
      approvalStage: 3,
    },
    { 
      name: 'আরিফ হোসেন', 
      uni: 'এনএসইউ (বিবিএ)', 
      gender: 'Male',
      rate: 4.2, 
      experience: 2,
      img: 'https://picsum.photos/id/66/100/100', 
      isVerified: false, 
      isOnlineAvailable: true,
      videoResumeUrl: null,
      bio: "এনএসইউ-তে বিবিএ শিক্ষার্থী। বিজনেস স্টাডিজ এবং ইকোনমিক্স বিষয়ে বিশেষজ্ঞ।",
      docs: [
        { name: 'জাতীয় পরিচয়পত্র', status: 'Verified', date: '2024-01-20' },
        { name: 'ছাত্র আইডি কার্ড', status: 'Submitted', date: '2024-02-15' },
        { name: 'জন্ম নিবন্ধন', status: 'Pending', date: '2024-02-18' }
      ],
      approvalStage: 2,
    }
  ];

  const filteredTutors = allTutors.filter(t => {
    if (showVerifiedOnly && !t.isVerified) return false;
    if (showOnlineOnly && !t.isOnlineAvailable) return false;
    if (t.rate < minRating) return false;
    if (t.experience < minExperience) return false;
    if (genderFilter !== 'All' && t.gender !== genderFilter) return false;
    if (uniFilter !== 'All' && !t.uni.includes(uniFilter)) return false;
    return true;
  });

  const sortedDocs = useMemo(() => {
    if (!selectedTutor) return [];
    const docs = [...selectedTutor.docs];
    if (docSortBy === 'status') {
      const statusOrder = { 'Verified': 1, 'Submitted': 2, 'Pending': 3 };
      return docs.sort((a, b) => statusOrder[a.status as keyof typeof statusOrder] - statusOrder[b.status as keyof typeof statusOrder]);
    } else {
      return docs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
  }, [selectedTutor, docSortBy]);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      const data = await getAIGeneratedJobs();
      setJobs(data);
      setLoading(false);
    };
    fetchJobs();
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setUploadProgress(0);
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            setMockVideoUrl('https://www.w3schools.com/html/mov_bbb.mp4');
            return 100;
          }
          return prev + 10;
        });
      }, 300);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center animate-in fade-in slide-in-from-bottom-4 duration-500 font-bangla">
      {/* Device Frame */}
      <div className="relative w-[360px] h-[720px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800 shrink-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20"></div>
        
        <div className="relative w-full h-full bg-white rounded-[2.2rem] overflow-hidden flex flex-col">
          {/* Mock Status Bar */}
          <div className="h-8 bg-white px-6 flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-900">9:41</span>
            <div className="flex gap-1.5">
              <div className="w-4 h-2 bg-slate-900 rounded-full opacity-20"></div>
              <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
            </div>
          </div>

          {selectedTutor ? (
            <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
              <header className="px-4 py-3 flex items-center gap-3 bg-white border-b border-slate-100">
                <button onClick={() => {
                  setSelectedTutor(null);
                  setMockVideoUrl(null);
                }} className="p-1 hover:bg-slate-100 rounded-lg text-slate-500">
                  <ChevronLeft size={20} />
                </button>
                <h2 className="font-bold text-slate-800 text-sm">টিউটর প্রোফাইল</h2>
              </header>

              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
                <div className="text-center">
                  <div className="relative inline-block">
                    <img src={selectedTutor.img} className="w-24 h-24 rounded-3xl object-cover border-4 border-white shadow-lg mx-auto" alt="" />
                    {selectedTutor.isVerified && (
                      <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-1.5 rounded-full border-4 border-slate-50">
                        <BadgeCheck size={20} />
                      </div>
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">{selectedTutor.name}</h3>
                  <div className="flex flex-col items-center gap-1 mt-1">
                    <p className="text-sm text-slate-500 font-medium">{selectedTutor.uni}</p>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      <span>{selectedTutor.gender === 'Male' ? 'পুরুষ' : 'মহিলা'}</span>
                      <span className="text-slate-200">|</span>
                      <span>{selectedTutor.experience}+ বছরের অভিজ্ঞতা</span>
                    </div>
                  </div>
                </div>

                {/* Video Resume Section */}
                <div className="bg-white rounded-[1.5rem] p-5 border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Video size={18} className="text-blue-600" />
                      <h4 className="font-bold text-slate-800 text-sm">৩০ সেকেন্ডের ভিডিও ইন্ট্রো</h4>
                    </div>
                    {selectedTutor.videoResumeUrl || mockVideoUrl ? (
                      <span className="text-[9px] font-bold px-2 py-1 rounded-md uppercase bg-emerald-50 text-emerald-600">সক্রিয়</span>
                    ) : (
                      <span className="text-[9px] font-bold px-2 py-1 rounded-md uppercase bg-slate-50 text-slate-400">নেই</span>
                    )}
                  </div>

                  {selectedTutor.videoResumeUrl || mockVideoUrl ? (
                    <div className="relative rounded-2xl overflow-hidden aspect-video bg-black group">
                      <video 
                        src={mockVideoUrl || selectedTutor.videoResumeUrl} 
                        className="w-full h-full object-cover opacity-80"
                        controls
                      />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity">
                         <Play size={40} className="text-white opacity-50" />
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-slate-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-3 bg-slate-50/50">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-slate-400">
                        <Upload size={24} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">কোন ভিডিও নেই</p>
                        <p className="text-[10px] text-slate-500 max-w-[160px] mx-auto">একটি ৩০ সেকেন্ডের ভিডিও আপলোড করলে হায়ার হওয়ার সম্ভাবনা ৪০% বেড়ে যায়!</p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-2">
                    <input 
                      type="file" 
                      accept="video/*" 
                      className="hidden" 
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                    />
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-700 transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                      {isUploading ? (
                        <>
                          <Loader2 size={14} className="animate-spin text-blue-600" />
                          <span>আপলোড হচ্ছে {uploadProgress}%</span>
                        </>
                      ) : (
                        <>
                          <Upload size={14} />
                          <span>{selectedTutor.videoResumeUrl || mockVideoUrl ? 'ভিডিও আপডেট করুন' : 'ভিডিও আপলোড করুন'}</span>
                        </>
                      )}
                    </button>
                    <p className="text-[8px] text-center text-slate-400">সর্বোচ্চ ১০ এমবি • ফরম্যাট: MP4, MOV</p>
                  </div>
                </div>

                {/* Verification Hub */}
                <div className="bg-white rounded-[1.5rem] p-5 border border-slate-100 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800 text-sm">ভেরিফিকেশন হাব</h4>
                    <span className={`text-[9px] font-bold px-2 py-1 rounded-md uppercase ${selectedTutor.isVerified ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
                      {selectedTutor.isVerified ? 'সম্পূর্ণ ভেরিফাইড' : 'প্রক্রিয়াধীন'}
                    </span>
                  </div>

                  <div className="relative pl-6 space-y-6">
                    <div className="absolute left-2.5 top-1 bottom-1 w-0.5 bg-slate-100"></div>
                    
                    <div className="relative">
                      <div className={`absolute -left-[1.35rem] w-3 h-3 rounded-full border-2 border-white shadow-sm ${selectedTutor.approvalStage >= 1 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-800">১. প্রাথমিক তথ্য</p>
                        <p className="text-[9px] text-slate-500">প্রোফাইল ও শিক্ষাগত তথ্য জমা দেওয়া হয়েছে।</p>
                      </div>
                    </div>

                    <div className="relative">
                      <div className={`absolute -left-[1.35rem] w-3 h-3 rounded-full border-2 border-white shadow-sm ${selectedTutor.approvalStage >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                      <div>
                        <div className="flex items-center justify-between pr-2 mb-2">
                          <p className="text-[11px] font-bold text-slate-800">২. ডকুমেন্ট যাচাইকরণ</p>
                          <div className="flex bg-slate-100 p-0.5 rounded-lg">
                            <button onClick={() => setDocSortBy('status')} className={`p-1 rounded-md ${docSortBy === 'status' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}>
                              <LayoutList size={10} />
                            </button>
                            <button onClick={() => setDocSortBy('date')} className={`p-1 rounded-md ${docSortBy === 'date' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'}`}>
                              <Calendar size={10} />
                            </button>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-2">
                          {sortedDocs.map((doc: any, idx: number) => (
                            <div key={idx} className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-100">
                              <div className="flex items-center gap-2">
                                <div className={`p-1 rounded-lg ${doc.status === 'Verified' ? 'bg-emerald-100 text-emerald-600' : doc.status === 'Submitted' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'}`}>
                                  {doc.status === 'Verified' ? <Check size={10} /> : doc.status === 'Submitted' ? <Clock size={10} /> : <AlertCircle size={10} />}
                                </div>
                                <div>
                                  <p className="text-[9px] font-bold text-slate-700 leading-none">{doc.name}</p>
                                  <p className="text-[8px] text-slate-400 mt-1">{doc.date}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className={`absolute -left-[1.35rem] w-3 h-3 rounded-full border-2 border-white shadow-sm ${selectedTutor.approvalStage >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-800">৩. চূড়ান্ত অনুমোদন</p>
                        <p className="text-[9px] text-slate-500">এডমিন দ্বারা ম্যানুয়াল রিভিউ।</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-slate-800 text-sm">আমার সম্পর্কে</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{selectedTutor.bio}</p>
                </div>

                <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-2xl shadow-lg shadow-blue-100 active:scale-[0.98] transition-all">
                  হায়ার করার অনুরোধ
                </button>
              </div>
            </div>
          ) : (
            <>
              <header className="px-5 py-3 flex items-center justify-between bg-white border-b border-slate-50">
                 <div>
                    <h2 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">বর্তমান অবস্থান</h2>
                    <div className="flex items-center gap-1">
                      <MapPin size={12} className="text-blue-600" />
                      <span className="text-xs font-bold text-slate-800">ধানমন্ডি, ঢাকা</span>
                    </div>
                 </div>
                 <button className="bg-slate-50 p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
                   <Bell size={18} />
                 </button>
              </header>

              <main className="flex-1 overflow-y-auto px-5 py-2 scroll-smooth bg-white">
                {activeTab === 'home' && (
                  <div className="space-y-6">
                    <div className="bg-blue-600 rounded-[1.5rem] p-5 text-white shadow-lg shadow-blue-100 relative overflow-hidden">
                       <div className="relative z-10">
                         <h3 className="text-lg font-bold mb-1">পারফেক্ট টিউটর খুঁজে নিন</h3>
                         <p className="text-[10px] opacity-80 leading-relaxed mb-4 max-w-[180px]">সেরা বিশ্ববিদ্যালয়ের ভেরিফাইড টিউটরদের সাথে যুক্ত হোন।</p>
                         <button className="bg-white text-blue-600 px-4 py-2 rounded-xl text-[10px] font-bold shadow-sm active:scale-95 transition-transform">টিউশন পোস্ট করুন</button>
                       </div>
                       <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-50"></div>
                    </div>

                    <div className="flex items-center justify-between">
                       <h4 className="font-bold text-sm text-slate-800">সাম্প্রতিক টিউশন</h4>
                       <button className="text-[10px] font-bold text-blue-600">সব দেখুন</button>
                    </div>

                    <div className="space-y-4">
                      {loading ? (
                        <div className="space-y-4 animate-pulse">
                          {[1,2,3].map(i => (
                            <div key={i} className="h-28 bg-slate-50 rounded-2xl border border-slate-100"></div>
                          ))}
                        </div>
                      ) : (
                        jobs.map((job) => (
                          <div key={job.id} className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:border-blue-100 transition-all active:scale-[0.98]">
                            <div className="flex justify-between items-start mb-2">
                               <span className="text-[9px] bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-bold uppercase tracking-tight">{job.medium}</span>
                               <span className="text-xs font-bold text-slate-900">{job.salary}</span>
                            </div>
                            <h5 className="font-bold text-xs text-slate-800 mb-1 leading-tight">{job.title}</h5>
                            <div className="flex items-center gap-1 text-[9px] text-slate-400 mb-3">
                               <MapPin size={9} /> {job.location} • {job.class}
                            </div>
                            <button className="w-full bg-slate-900 text-white text-[10px] font-bold py-2 rounded-lg hover:bg-slate-800 transition-colors">আবেদন করুন</button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'search' && (
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input className="w-full bg-slate-100 border-0 rounded-xl py-3 pl-10 pr-4 text-xs focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="টিউটর খুঁজুন (যেমন: বুয়েট গণিত)" />
                    </div>

                    {/* Elite Filter Bar */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                      <button 
                        onClick={() => setShowVerifiedOnly(!showVerifiedOnly)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all shrink-0 border
                          ${showVerifiedOnly 
                            ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                      >
                        <ShieldCheck size={12} />
                        ভেরিফাইড
                      </button>

                      <button 
                        onClick={() => setShowOnlineOnly(!showOnlineOnly)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all shrink-0 border
                          ${showOnlineOnly 
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm' 
                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                      >
                        <Monitor size={12} />
                        অনলাইন
                      </button>

                      <div className="relative shrink-0">
                        <select 
                          value={genderFilter}
                          onChange={(e) => setGenderFilter(e.target.value)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border appearance-none pr-8
                            ${genderFilter !== 'All' 
                              ? 'bg-purple-600 border-purple-600 text-white shadow-sm' 
                              : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                        >
                          <option value="All">লিঙ্গ: সব</option>
                          <option value="Male">পুরুষ</option>
                          <option value="Female">মহিলা</option>
                        </select>
                        <Users size={10} className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${genderFilter !== 'All' ? 'text-white' : 'text-slate-400'}`} />
                      </div>

                      <div className="relative shrink-0">
                        <select 
                          value={minExperience}
                          onChange={(e) => setMinExperience(Number(e.target.value))}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border appearance-none pr-8
                            ${minExperience > 0 
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' 
                              : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                        >
                          <option value="0">অভিজ্ঞতা: সব</option>
                          <option value="1">১+ বছর</option>
                          <option value="3">৩+ বছর</option>
                          <option value="5">৫+ বছর</option>
                        </select>
                        <Briefcase size={10} className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${minExperience > 0 ? 'text-white' : 'text-slate-400'}`} />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-slate-800">সেরা টিউটররা ({filteredTutors.length})</h4>
                    </div>

                    <div className="space-y-3">
                      {filteredTutors.map((tutor, i) => (
                        <div 
                          key={i} 
                          onClick={() => setSelectedTutor(tutor)}
                          className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm hover:border-blue-200 transition-colors cursor-pointer active:scale-[0.99]"
                        >
                           <div className="relative">
                             <img src={tutor.img} className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-100" alt="" />
                             {tutor.isVerified && (
                               <div className="absolute -top-1 -right-1 bg-blue-600 text-white p-0.5 rounded-full border-2 border-white shadow-sm">
                                 <Check size={8} />
                               </div>
                             )}
                           </div>
                           <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h5 className="text-xs font-bold text-slate-800 truncate">{tutor.name}</h5>
                                {tutor.videoResumeUrl && (
                                  <button 
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setQuickViewTutor(tutor);
                                    }}
                                    className="flex items-center gap-1 bg-blue-600 px-1.5 py-0.5 rounded text-[7px] font-bold text-white uppercase tracking-tighter hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-100"
                                  >
                                    <Play size={8} fill="currentColor" />
                                    ইন্ট্রো
                                  </button>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-400 font-medium truncate mb-1">{tutor.uni} • {tutor.experience}y Exp.</p>
                              <div className="flex items-center gap-2">
                                 <div className={`flex items-center gap-0.5 bg-slate-50 px-1.5 py-0.5 rounded text-[7px] font-bold ${tutor.gender === 'Female' ? 'text-pink-600' : 'text-blue-600'} uppercase tracking-tighter ring-1 ring-slate-100`}>
                                     {tutor.gender === 'Male' ? 'পুরুষ' : 'মহিলা'}
                                 </div>
                                 {tutor.isOnlineAvailable && (
                                   <div className="flex items-center gap-0.5 bg-emerald-50 px-1.5 py-0.5 rounded text-[7px] font-bold text-emerald-600 uppercase tracking-tighter ring-1 ring-emerald-100">
                                      <Monitor size={8} />
                                      অনলাইন
                                   </div>
                                 )}
                                 {tutor.isVerified && (
                                  <div className="flex items-center gap-0.5 bg-blue-50 px-1.5 py-0.5 rounded text-[7px] font-bold text-blue-600 uppercase tracking-tighter ring-1 ring-blue-100">
                                     <ShieldCheck size={8} />
                                     ভেরিফাইড
                                  </div>
                                 )}
                              </div>
                           </div>
                           <div className="flex flex-col items-end gap-1 shrink-0">
                              <div className="flex items-center gap-0.5">
                                <Star size={10} className="text-amber-500 fill-amber-500" />
                                <span className="text-[10px] font-bold text-slate-700">{tutor.rate}</span>
                              </div>
                              <ChevronRight size={14} className="text-slate-300" />
                           </div>
                        </div>
                      ))}

                      {filteredTutors.length === 0 && (
                        <div className="py-10 text-center space-y-2">
                          <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Search className="text-slate-300" size={24} />
                          </div>
                          <p className="text-xs font-bold text-slate-800">কিছু পাওয়া যায়নি</p>
                          <p className="text-[10px] text-slate-500">অনুগ্রহ করে ফিল্টার পরিবর্তন করে দেখুন।</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </main>

              <nav className="h-16 bg-white border-t border-slate-100 px-6 flex items-center justify-between shrink-0">
                 <button onClick={() => setActiveTab('home')} className={`p-2 transition-all active:scale-90 ${activeTab === 'home' ? 'text-blue-600' : 'text-slate-300'}`}>
                   <Home size={22} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
                 </button>
                 <button onClick={() => setActiveTab('search')} className={`p-2 transition-all active:scale-90 ${activeTab === 'search' ? 'text-blue-600' : 'text-slate-300'}`}>
                   <Search size={22} strokeWidth={activeTab === 'search' ? 2.5 : 2} />
                 </button>
                 <button className="relative -top-4 p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-200 active:scale-90 transition-all">
                   <PlusCircle size={28} />
                 </button>
                 <button className="p-2 text-slate-300 transition-all active:scale-90">
                   <Bell size={22} />
                 </button>
                 <button className="p-2 text-slate-300 transition-all active:scale-90">
                   <User size={22} />
                 </button>
              </nav>

              {/* Quick Video Overlay */}
              {quickViewTutor && (
                <div className="absolute inset-0 z-[100] bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-full max-w-[280px] space-y-4">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center">
                          <Video size={12} />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold leading-none">{quickViewTutor.name}</p>
                          <p className="text-[8px] opacity-60">ভিডিও ইন্ট্রো</p>
                        </div>
                      </div>
                      <button onClick={() => setQuickViewTutor(null)} className="text-white/60 hover:text-white transition-colors">
                        <XCircle size={24} />
                      </button>
                    </div>
                    <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                      <video 
                        src={quickViewTutor.videoResumeUrl} 
                        autoPlay 
                        controls 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <p className="text-[9px] text-white/40 text-center px-4 italic leading-snug">
                      "৩০ সেকেন্ডে টিউটরের কথা বলার দক্ষতা এবং পড়ানোর ভঙ্গি দেখে নিন।"
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <div className="flex-1 max-w-md space-y-6">
        <div className="inline-flex items-center gap-2 bg-blue-100 px-3 py-1 rounded-full text-xs font-bold text-blue-700 uppercase tracking-widest">
           Live Prototype
        </div>
        <h2 className="text-3xl font-bold text-slate-900">ভিডিও জীবনবৃত্তান্ত (Bangla)</h2>
        <p className="text-slate-500 leading-relaxed">
          আমাদের <span className="text-blue-600 font-bold">ভিডিও রেজ্যুমে ফিচারটি</span> এখন সম্পূর্ণ বাংলায়। এটি টিউটরদের ব্যক্তিত্ব ফুটিয়ে তুলতে সাহায্য করে এবং অভিভাবকদের সিদ্ধান্ত নেওয়া সহজ করে।
        </p>
        
        <div className="space-y-4">
           {[
             { title: 'সার্চ রেজাল্টে কুইক প্লে', desc: 'এখন টিউটর প্রোফাইল না খুলেই সরাসরি সার্চ লিস্ট থেকে ভিডিও দেখে নেওয়া সম্ভব।' },
             { title: 'উন্নত ভেরিফিকেশন হাব', desc: 'টিউটরের সব ডকুমেন্টের স্ট্যাটাস এখন আরও বিস্তারিতভাবে দেখা যাবে।' },
             { title: 'ব্যবহারকারী বান্ধব ইন্টারফেস', desc: 'সম্পূর্ণ ইন্টারফেসটি স্থানীয় বাজারের কথা মাথায় রেখে ডিজাইন করা হয়েছে।' }
           ].map((item, i) => (
             <div key={i} className="flex gap-4 items-start">
                <div className="mt-1 bg-blue-100 text-blue-600 p-1.5 rounded-lg">
                  <Video size={16} />
                </div>
                <div>
                   <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                   <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
             </div>
           ))}
        </div>

        <div className="p-6 bg-slate-900 rounded-3xl text-white border border-slate-800 shadow-xl">
           <div className="flex items-center gap-2 mb-3">
             <AlertCircle size={16} className="text-amber-500" />
             <p className="text-xs opacity-60 uppercase tracking-widest font-bold">মার্কেট অ্যানালাইসিস</p>
           </div>
           <p className="text-sm font-medium opacity-90 italic leading-relaxed">
             "বাংলাদেশে টিউশন খোঁজার ক্ষেত্রে বিশ্বস্ততা সবচেয়ে বড় চ্যালেঞ্জ। ভিডিও রেজ্যুমে এবং মাল্টি-স্টেজ ভেরিফিকেশন এই সমস্যার আধুনিক সমাধান।"
           </p>
        </div>
      </div>
    </div>
  );
};

export default Prototype;