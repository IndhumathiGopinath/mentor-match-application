export interface Mentor {
  id: string;
  name: string;
  title: string;
  company: string;
  bio: string;
  avatar: string;
  skills: string[];
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  availability: string[]; // e.g. ["Monday", "Wednesday"]
  experience: number; // years
  verificationStatus: 'unverified' | 'pending' | 'verified' | 'rejected';
  verificationDocumentUrl?: string;
  verifiedAt?: string;
}

export interface Booking {
  id: string;
  mentorId: string;
  menteeId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'mentor' | 'mentee' | 'admin';
  profileImage?: string;
}
