import React from 'react';
import { 
  FileText, 
  Users, 
  Smartphone, 
  Database, 
  DollarSign, 
  Calendar, 
  Target,
  ShieldCheck,
  Video,
  MessageSquare,
  MapPin
} from 'lucide-react';
import { PRDSection } from './types';

export const PRD_SECTIONS: PRDSection[] = [
  { id: 'overview', title: 'প্রজেক্ট ওভারভিউ', icon: <Target className="w-5 h-5" /> },
  { id: 'features', title: 'অ্যাপের বৈশিষ্ট্যসমূহ', icon: <Users className="w-5 h-5" /> },
  { id: 'usp', title: 'ইউনিক সেলিং পয়েন্ট', icon: <ShieldCheck className="w-5 h-5" /> },
  { id: 'tech', title: 'প্রযুক্তিগত কাঠামো', icon: <Smartphone className="w-5 h-5" /> },
  { id: 'database', title: 'ডেটাবেস ডিজাইন', icon: <Database className="w-5 h-5" /> },
  { id: 'monetization', title: 'মনিটাইজেশন মডেল', icon: <DollarSign className="w-5 h-5" /> },
  { id: 'roadmap', title: 'ডেভেলপমেন্ট রোডম্যাপ', icon: <Calendar className="w-5 h-5" /> },
  { id: 'prototype', title: 'ইন্টারেক্টিভ প্রোটোটাইপ', icon: <FileText className="w-5 h-5" /> },
];

export const USPs = [
  { 
    title: 'জিওলোকেশন ইন্টিগ্রেশন', 
    desc: 'গুগল ম্যাপস ম্যাট্রিক্স এপিআই ব্যবহার করে টিউটর এবং গার্ডিয়ানের দূরত্বের রিয়েল-টাইম হিসাব।',
    icon: <MapPin className="text-emerald-500" />
  },
  { 
    title: '৩০ সেকেন্ডের ভিডিও জীবনবৃত্তান্ত', 
    desc: 'টিউটররা তাদের কথা বলার দক্ষতা দেখাতে পারবেন, যা অভিভাবকের আস্থা ৪০% পর্যন্ত বাড়িয়ে দেয়।',
    icon: <Video className="text-blue-500" />
  },
  { 
    title: 'ইন-অ্যাপ আলোচনা', 
    desc: 'গোপনীয়তা রক্ষাকারী চ্যাট সিস্টেম যেখানে হায়ার নিশ্চিত হওয়ার পরেই ফোন নম্বর দেখা যাবে।',
    icon: <MessageSquare className="text-purple-500" />
  }
];