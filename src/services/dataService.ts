import { Mentor, Booking, User } from '../types';
import { INITIAL_MENTORS } from '../constants';

class DataService {
  private mentors: Mentor[] = INITIAL_MENTORS;
  private bookings: Booking[] = [];
  private users: User[] = [];
  private currentUser: User | null = null;

  constructor() {
    this.loadFromLocal();
    // Ensure default admin exists
    if (!this.users.some(u => u.email === 'admin@expertbridge.com')) {
      this.users.push({
        id: 'admin-1',
        name: 'System Admin',
        email: 'admin@expertbridge.com',
        role: 'admin'
      });
      this.saveToLocal();
    }
  }

  getMentors(): Mentor[] {
    return this.mentors;
  }

  getMentorById(id: string): Mentor | undefined {
    return this.mentors.find(m => m.id === id);
  }

  getBookings(): Booking[] {
    const user = this.getCurrentUser();
    if (!user) return [];
    return this.bookings.filter(b => b.menteeId === user.id);
  }

  private saveToLocal() {
    localStorage.setItem('mentormatch_bookings', JSON.stringify(this.bookings));
    localStorage.setItem('mentormatch_users', JSON.stringify(this.users));
    localStorage.setItem('mentormatch_currentUser', JSON.stringify(this.currentUser));
  }

  loadFromLocal() {
    const savedBookings = localStorage.getItem('mentormatch_bookings');
    if (savedBookings) this.bookings = JSON.parse(savedBookings);

    const savedUsers = localStorage.getItem('mentormatch_users');
    if (savedUsers) this.users = JSON.parse(savedUsers);

    const savedUser = localStorage.getItem('mentormatch_currentUser');
    if (savedUser) this.currentUser = JSON.parse(savedUser);
  }

  login(email: string): User | null {
    const user = this.users.find(u => u.email === email);
    if (user) {
      this.currentUser = user;
      this.saveToLocal();
      return user;
    }
    return null;
  }

  register(name: string, email: string, role: 'mentor' | 'mentee' = 'mentee'): User {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role
    };

    if (role === 'mentor') {
      const newMentor: Mentor = {
        id: newUser.id,
        name: newUser.name,
        title: 'New Mentor',
        company: 'Freelance',
        bio: 'Welcome! Please update your bio.',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
        skills: [],
        hourlyRate: 50,
        rating: 0,
        reviewCount: 0,
        availability: [],
        experience: 0,
        verificationStatus: 'unverified'
      };
      this.mentors.push(newMentor);
    }

    this.users.push(newUser);
    this.currentUser = newUser;
    this.saveToLocal();
    return newUser;
  }

  submitVerification(mentorId: string, documentUrl: string) {
    const mentor = this.mentors.find(m => m.id === mentorId);
    if (mentor) {
      mentor.verificationStatus = 'pending';
      mentor.verificationDocumentUrl = documentUrl;
      this.saveToLocal();
    }
  }

  getPendingMentors(): Mentor[] {
    return this.mentors.filter(m => m.verificationStatus === 'pending');
  }

  verifyMentor(mentorId: string, status: 'verified' | 'rejected') {
    const mentor = this.mentors.find(m => m.id === mentorId);
    if (mentor) {
      mentor.verificationStatus = status;
      mentor.verifiedAt = status === 'verified' ? new Date().toISOString() : undefined;
      this.saveToLocal();
    }
  }

  updateMentorProfile(mentorId: string, updates: Partial<Mentor>) {
    const index = this.mentors.findIndex(m => m.id === mentorId);
    if (index !== -1) {
      this.mentors[index] = { ...this.mentors[index], ...updates };
      this.saveToLocal();
    }
  }

  createBooking(booking: Omit<Booking, 'id'>): Booking {
    const newBooking: Booking = {
      ...booking,
      id: Math.random().toString(36).substr(2, 9)
    };
    this.bookings.push(newBooking);
    this.saveToLocal();
    return newBooking;
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  logout() {
    this.currentUser = null;
    this.saveToLocal();
  }
}

export const dataService = new DataService();
