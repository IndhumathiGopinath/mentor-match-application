import { Mentor } from './types';

export const INITIAL_MENTORS: Mentor[] = [
  {
    id: 'm1',
    name: 'Sarah Chen',
    title: 'Senior Engineering Manager',
    company: 'Google',
    bio: 'Passionate about distributed systems and building high-performing teams. 12+ years in technical leadership.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    skills: ['Java', 'Cloud Architecture', 'Leadership', 'System Design'],
    hourlyRate: 150,
    rating: 4.9,
    reviewCount: 124,
    availability: ['Monday', 'Tuesday', 'Friday'],
    experience: 12,
    verificationStatus: 'verified'
  },
  {
    id: 'm2',
    name: 'Marcus Rodriguez',
    title: 'Principal Software Architect',
    company: 'Microsoft',
    bio: 'Specialist in .NET and Azure. I help developers bridge the gap between coding and architecture.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    skills: ['C#', 'SQL', 'Azure', 'Microservices'],
    hourlyRate: 120,
    rating: 4.8,
    reviewCount: 89,
    availability: ['Wednesday', 'Thursday'],
    experience: 15,
    verificationStatus: 'verified'
  },
  {
    id: 'm3',
    name: 'Elena Popova',
    title: 'Staff Frontend Engineer',
    company: 'Stripe',
    bio: 'React and Design Systems expert. Obsessed with performance and accessibility.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    skills: ['React', 'TypeScript', 'Tailwind', 'Performance'],
    hourlyRate: 140,
    rating: 5.0,
    reviewCount: 56,
    availability: ['Tuesday', 'Thursday'],
    experience: 8,
    verificationStatus: 'verified'
  },
  {
    id: 'm4',
    name: 'David Kim',
    title: 'Full Stack Lead',
    company: 'Netflix',
    bio: 'Building scalable web apps that millions of people love. Expert in Node.js and React.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    skills: ['Node.js', 'React', 'MongoDB', 'AWS'],
    hourlyRate: 110,
    rating: 4.7,
    reviewCount: 204,
    availability: ['Monday', 'Wednesday', 'Saturday'],
    experience: 10,
    verificationStatus: 'verified'
  }
];

export const CATEGORIES = [
  'All', 'Java', 'React', 'Node.js', 'Cloud Architecture', 'Leadership', 'System Design', 'TypeScript'
];
