
// Import React to resolve 'Cannot find namespace React' error for React.ReactNode
import React from 'react';

export enum UserRole {
  TUTOR = 'TUTOR',
  GUARDIAN = 'GUARDIAN',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  isVerified: boolean;
  gender: 'Male' | 'Female' | 'Other';
}

export interface TutorProfile extends User {
  university: string;
  background: 'Science' | 'Commerce' | 'Arts';
  education: string;
  subjects: string[];
  preferredAreas: string[];
  salaryRange: string;
  videoResumeUrl?: string;
  rating: number;
  experienceYears: number;
}

export interface TuitionJob {
  id: string;
  title: string;
  medium: 'Bangla' | 'English Version' | 'English Medium' | 'Madrasa';
  class: string;
  subjects: string[];
  salary: string;
  daysPerWeek: number;
  location: string;
  guardianId: string;
  createdAt: string;
}

export interface PRDSection {
  id: string;
  title: string;
  icon: React.ReactNode;
}
