/**
 * Invite Store — localStorage-based bridge between admin invite and user signup.
 * Simulates backend invite/signup flow without a real server.
 */

import type { User } from '@/data/mockData';

const INVITES_KEY = 'pms_invites';
const SIGNUPS_KEY = 'pms_signups';

export interface Invite {
  email: string;
  sentAt: string;
  token: string;
}

export interface SignupData {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  profilePicture: string | null; // base64 or null
  createdAt: string;
}

// ---- Invites ----
export const getInvites = (): Invite[] => {
  try { return JSON.parse(localStorage.getItem(INVITES_KEY) || '[]'); }
  catch { return []; }
};

export const addInvite = (email: string): Invite => {
  const invites = getInvites();
  const token = btoa(`${email}:${Date.now()}`);
  const invite: Invite = { email, sentAt: new Date().toISOString(), token };
  invites.push(invite);
  localStorage.setItem(INVITES_KEY, JSON.stringify(invites));
  return invite;
};

export const isInvited = (email: string): boolean => {
  return getInvites().some(i => i.email.toLowerCase() === email.toLowerCase());
};

// ---- Signups ----
export const getSignups = (): SignupData[] => {
  try { return JSON.parse(localStorage.getItem(SIGNUPS_KEY) || '[]'); }
  catch { return []; }
};

export const addSignup = (data: Omit<SignupData, 'id' | 'createdAt'>): SignupData => {
  const signups = getSignups();
  const signup: SignupData = {
    ...data,
    id: `signup-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  signups.push(signup);
  localStorage.setItem(SIGNUPS_KEY, JSON.stringify(signups));
  return signup;
};

export const getSignupByEmail = (email: string): SignupData | undefined => {
  return getSignups().find(s => s.email.toLowerCase() === email.toLowerCase());
};

// Convert signup to User object for the users list
export const signupToUser = (s: SignupData): User => ({
  id: s.id,
  name: s.fullName,
  email: s.email,
  role: 'User',
  avatar: '',
  projects: 0,
  status: 'Pending',
  lastLogin: 'Never',
  phone: s.mobile,
  department: '',
});

// Store passwords (simulated)
const PASSWORDS_KEY = 'pms_passwords';
export const storePassword = (email: string, password: string) => {
  const passwords = JSON.parse(localStorage.getItem(PASSWORDS_KEY) || '{}');
  passwords[email.toLowerCase()] = password;
  localStorage.setItem(PASSWORDS_KEY, JSON.stringify(passwords));
};

export const verifyPassword = (email: string, password: string): boolean => {
  const passwords = JSON.parse(localStorage.getItem(PASSWORDS_KEY) || '{}');
  return passwords[email.toLowerCase()] === password;
};

// Generate signup link
export const generateSignupLink = (email: string): string => {
  const baseUrl = window.location.origin;
  return `${baseUrl}/signup?email=${encodeURIComponent(email)}`;
};
