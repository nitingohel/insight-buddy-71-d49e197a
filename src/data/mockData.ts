// ========== TYPES ==========
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  projects: number;
  status: 'Active' | 'Inactive' | 'Pending';
  lastLogin: string;
  phone?: string;
  department?: string;
}

export interface Platform {
  id: string;
  name: string;
  icon: string;
  channels: string[];
  status: 'Connected' | 'Disconnected' | 'Expiring';
  projects: number;
  spendMTD: string;
  avgROAS: string;
  color: string;
  tokenExpiry?: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  type: string;
  platforms: string[];
  manager: string;
  budget: string;
  budgetUsed: number;
  status: 'Active' | 'On Hold' | 'Completed' | 'Budget Warning';
  spend: string;
  revenue: string;
  leads: number;
  cpl: string;
  roas: string;
  country: string;
  createdAt: string;
  updatedAt: string;
}

export interface PerformanceEntry {
  id: string;
  date: string;
  project: string;
  platform: string;
  spend: number;
  leads: number;
  cpl: number;
  revenue: number;
  roas: number;
}

export interface Role {
  id: string;
  name: string;
  type: 'System' | 'Custom';
  userCount: number;
  permissions: Record<string, 'Full' | 'View' | 'None'>;
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  time: string;
  read: boolean;
}

// ========== MOCK DATA ==========

export const users: User[] = [
  { id: '1', name: 'Super Admin', email: 'super-admin@adtorise.com', role: 'Super Admin', avatar: 'SA', projects: 54, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43210', department: 'Administration' },
  { id: '2', name: 'Amit Mehta', email: 'amit.mehta@adtorise.com', role: 'Account Manager', avatar: 'AM', projects: 12, status: 'Active', lastLogin: '08:42', phone: '+91 98765 43211', department: 'Account Management' },
  { id: '3', name: 'Priya Sharma', email: 'priya.s@adtorise.com', role: 'Media Buyer', avatar: 'PS', projects: 8, status: 'Active', lastLogin: 'Yesterday', phone: '+91 98765 43212', department: 'Media Buying' },
  { id: '4', name: 'Rahul Kumar', email: 'rahul.k@adtorise.com', role: 'Data Analyst', avatar: 'RK', projects: 6, status: 'Active', lastLogin: 'Mar 29', phone: '+91 98765 43213', department: 'Analytics' },
  { id: '5', name: 'Sneha Joshi', email: 'sneha.j@adtorise.com', role: 'Media Buyer', avatar: 'SJ', projects: 7, status: 'Inactive', lastLogin: 'Mar 10', phone: '+91 98765 43214', department: 'Media Buying' },
  { id: '6', name: 'Vikram Nair', email: 'vikram.n@adtorise.com', role: 'Account Manager', avatar: 'VN', projects: 9, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43215', department: 'Account Management' },
  { id: '7', name: 'Ananya Patel', email: 'ananya.p@adtorise.com', role: 'Media Buyer', avatar: 'AP', projects: 5, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43216', department: 'Media Buying' },
  { id: '8', name: 'Karan Singh', email: 'karan.s@adtorise.com', role: 'Account Manager', avatar: 'KS', projects: 10, status: 'Active', lastLogin: 'Yesterday', phone: '+91 98765 43217', department: 'Account Management' },
  { id: '9', name: 'Meera Reddy', email: 'meera.r@adtorise.com', role: 'Data Analyst', avatar: 'MR', projects: 4, status: 'Pending', lastLogin: 'Never', phone: '+91 98765 43218', department: 'Analytics' },
  { id: '10', name: 'Arjun Desai', email: 'arjun.d@adtorise.com', role: 'Media Buyer', avatar: 'AD', projects: 6, status: 'Active', lastLogin: 'Mar 30', phone: '+91 98765 43219', department: 'Media Buying' },
  { id: '11', name: 'Pooja Verma', email: 'pooja.v@adtorise.com', role: 'Account Manager', avatar: 'PV', projects: 8, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43220', department: 'Account Management' },
  { id: '12', name: 'Ravi Gupta', email: 'ravi.g@adtorise.com', role: 'Media Buyer', avatar: 'RG', projects: 3, status: 'Inactive', lastLogin: 'Feb 20', phone: '+91 98765 43221', department: 'Media Buying' },
  { id: '13', name: 'Divya Iyer', email: 'divya.i@adtorise.com', role: 'Data Analyst', avatar: 'DI', projects: 5, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43222', department: 'Analytics' },
  { id: '14', name: 'Nikhil Jain', email: 'nikhil.j@adtorise.com', role: 'Media Buyer', avatar: 'NJ', projects: 7, status: 'Active', lastLogin: 'Yesterday', phone: '+91 98765 43223', department: 'Media Buying' },
  { id: '15', name: 'Sanya Malhotra', email: 'sanya.m@adtorise.com', role: 'Account Manager', avatar: 'SM', projects: 11, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43224', department: 'Account Management' },
  { id: '16', name: 'Tarun Bhat', email: 'tarun.b@adtorise.com', role: 'Media Buyer', avatar: 'TB', projects: 4, status: 'Active', lastLogin: 'Mar 28', phone: '+91 98765 43225', department: 'Media Buying' },
  { id: '17', name: 'Ishita Chopra', email: 'ishita.c@adtorise.com', role: 'Data Analyst', avatar: 'IC', projects: 3, status: 'Pending', lastLogin: 'Never', phone: '+91 98765 43226', department: 'Analytics' },
  { id: '18', name: 'Manish Tiwari', email: 'manish.t@adtorise.com', role: 'Media Buyer', avatar: 'MT', projects: 6, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43227', department: 'Media Buying' },
  { id: '19', name: 'Kavita Rao', email: 'kavita.r@adtorise.com', role: 'Account Manager', avatar: 'KR', projects: 7, status: 'Active', lastLogin: 'Yesterday', phone: '+91 98765 43228', department: 'Account Management' },
  { id: '20', name: 'Deepak Pandey', email: 'deepak.p@adtorise.com', role: 'Media Buyer', avatar: 'DP', projects: 5, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43229', department: 'Media Buying' },
  { id: '21', name: 'Shruti Nayak', email: 'shruti.n@adtorise.com', role: 'Media Buyer', avatar: 'SN', projects: 4, status: 'Active', lastLogin: 'Mar 31', phone: '+91 98765 43230', department: 'Media Buying' },
  { id: '22', name: 'Varun Saxena', email: 'varun.s@adtorise.com', role: 'Data Analyst', avatar: 'VS', projects: 3, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43231', department: 'Analytics' },
  { id: '23', name: 'Neha Kulkarni', email: 'neha.k@adtorise.com', role: 'Media Buyer', avatar: 'NK', projects: 5, status: 'Active', lastLogin: 'Yesterday', phone: '+91 98765 43232', department: 'Media Buying' },
  { id: '24', name: 'Rohit Agarwal', email: 'rohit.a@adtorise.com', role: 'Account Manager', avatar: 'RA', projects: 9, status: 'Active', lastLogin: 'Today', phone: '+91 98765 43233', department: 'Account Management' },
];

export const platforms: Platform[] = [
  { id: '1', name: 'Google Ads', icon: 'G', channels: ['Search', 'Display', 'Shopping', 'YouTube'], status: 'Connected', projects: 28, spendMTD: '₹22.4L', avgROAS: '4.2x', color: 'hsl(var(--chart-1))' },
  { id: '2', name: 'Meta Ads', icon: 'f', channels: ['Facebook', 'Instagram', 'Messenger'], status: 'Connected', projects: 18, spendMTD: '₹16.8L', avgROAS: '3.6x', color: 'hsl(var(--chart-2))' },
  { id: '3', name: 'Bing Ads', icon: 'b', channels: ['Microsoft Search', 'Audience'], status: 'Expiring', projects: 6, spendMTD: '₹5.9L', avgROAS: '2.8x', color: 'hsl(var(--chart-3))', tokenExpiry: '2 days' },
  { id: '4', name: 'LinkedIn Ads', icon: 'in', channels: ['Sponsored Content', 'Lead Gen Forms'], status: 'Connected', projects: 4, spendMTD: '₹3.1L', avgROAS: '3.1x', color: 'hsl(var(--chart-4))' },
];

export const projects: Project[] = [
  { id: '1', name: 'AIIM', client: 'AIIM Institute', type: 'Education', platforms: ['Google Ads', 'Meta Ads'], manager: 'Amit Mehta', budget: '₹35L', budgetUsed: 82, status: 'Active', spend: '₹33.5L', revenue: '₹134.0L', leads: 8840, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '2', name: 'Alfa Pumps', client: 'Alfa Industries', type: 'Industrial', platforms: ['Google Ads'], manager: 'Priya Sharma', budget: '₹3L', budgetUsed: 65, status: 'Active', spend: '₹2.2L', revenue: '₹8.9L', leads: 590, cpl: '₹380', roas: '3.93x', country: 'India', createdAt: '2025-06-15', updatedAt: '2026-04-01' },
  { id: '3', name: 'Ample Mods', client: 'Ample Tech', type: 'Technology', platforms: ['Google Ads', 'Meta Ads'], manager: 'Vikram Nair', budget: '₹10L', budgetUsed: 72, status: 'Active', spend: '₹8.0L', revenue: '₹32.1L', leads: 2120, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-05-10', updatedAt: '2026-04-01' },
  { id: '4', name: 'Avocats Services', client: 'Avocats Legal', type: 'Legal', platforms: ['Google Ads'], manager: 'Rahul Kumar', budget: '₹3L', budgetUsed: 55, status: 'Active', spend: '₹2.4L', revenue: '₹9.7L', leads: 640, cpl: '₹381', roas: '4.0x', country: 'India', createdAt: '2025-07-01', updatedAt: '2026-04-01' },
  { id: '5', name: 'Berks', client: 'Berks Holdings', type: 'Real Estate', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Amit Mehta', budget: '₹120L', budgetUsed: 88, status: 'Budget Warning', spend: '₹109.2L', revenue: '₹436.7L', leads: 28800, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '6', name: 'Bonzer Marketers', client: 'Bonzer Digital', type: 'Marketing', platforms: ['Meta Ads'], manager: 'Ananya Patel', budget: '₹1L', budgetUsed: 15, status: 'Active', spend: '₹0.17L', revenue: '₹0.67L', leads: 44, cpl: '₹382', roas: '4.0x', country: 'India', createdAt: '2026-01-15', updatedAt: '2026-04-01' },
  { id: '7', name: 'Botnia', client: 'Botnia Skincare', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads'], manager: 'Priya Sharma', budget: '₹20L', budgetUsed: 78, status: 'Active', spend: '₹17.0L', revenue: '₹68.2L', leads: 4500, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '8', name: 'Buy Mobile AU', client: 'Buy Mobile Pty', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads'], manager: 'Karan Singh', budget: '₹30L', budgetUsed: 80, status: 'Budget Warning', spend: '₹26.3L', revenue: '₹105.0L', leads: 6920, cpl: '₹380', roas: '4.0x', country: 'Australia', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '9', name: 'Buy Mobile NZ', client: 'Buy Mobile NZ Ltd', type: 'E-Commerce', platforms: ['Google Ads'], manager: 'Karan Singh', budget: '₹6L', budgetUsed: 75, status: 'Budget Warning', spend: '₹5.3L', revenue: '₹21.1L', leads: 1390, cpl: '₹380', roas: '4.0x', country: 'New Zealand', createdAt: '2025-05-01', updatedAt: '2026-04-01' },
  { id: '10', name: 'Charging Cable', client: 'Charging Cable Co', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads'], manager: 'Pooja Verma', budget: '₹2L', budgetUsed: 52, status: 'Budget Warning', spend: '₹1.2L', revenue: '₹4.8L', leads: 315, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-06-01', updatedAt: '2026-04-01' },
  { id: '11', name: 'Cheap SSL Shop', client: 'SSL Solutions', type: 'Technology', platforms: ['Google Ads', 'Bing Ads'], manager: 'Vikram Nair', budget: '₹50L', budgetUsed: 82, status: 'Active', spend: '₹44.8L', revenue: '₹179.1L', leads: 11800, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '12', name: 'Confiance', client: 'Confiance Solutions', type: 'Technology', platforms: ['Google Ads'], manager: 'Sanya Malhotra', budget: '₹4L', budgetUsed: 72, status: 'Budget Warning', spend: '₹3.3L', revenue: '₹13.4L', leads: 882, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '13', name: 'Covermagix', client: 'Covermagix Pvt', type: 'E-Commerce', platforms: ['Meta Ads'], manager: 'Tarun Bhat', budget: '₹1L', budgetUsed: 38, status: 'Budget Warning', spend: '₹0.44L', revenue: '₹1.7L', leads: 115, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '14', name: 'Cuff Essentials', client: 'Cuff Fashion', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads'], manager: 'Ananya Patel', budget: '₹28L', budgetUsed: 82, status: 'Active', spend: '₹25.3L', revenue: '₹101.3L', leads: 6680, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '15', name: 'D Artists', client: 'D Artists Studio', type: 'Creative', platforms: ['Google Ads', 'Meta Ads'], manager: 'Priya Sharma', budget: '₹35L', budgetUsed: 79, status: 'Active', spend: '₹30.3L', revenue: '₹121.3L', leads: 7990, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '16', name: 'Direct Care', client: 'Direct Care Health', type: 'Healthcare', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Amit Mehta', budget: '₹60L', budgetUsed: 84, status: 'Active', spend: '₹55.0L', revenue: '₹220.2L', leads: 14520, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '17', name: 'Empere', client: 'Empere Lifestyle', type: 'E-Commerce', platforms: ['Google Ads'], manager: 'Vikram Nair', budget: '₹5L', budgetUsed: 78, status: 'Active', spend: '₹4.5L', revenue: '₹17.8L', leads: 1175, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '18', name: 'Fort Dental', client: 'Fort Dental Clinic', type: 'Healthcare', platforms: ['Google Ads'], manager: 'Rahul Kumar', budget: '₹1L', budgetUsed: 8, status: 'Budget Warning', spend: '₹0.08L', revenue: '₹0.34L', leads: 22, cpl: '₹385', roas: '4.0x', country: 'India', createdAt: '2025-08-01', updatedAt: '2026-04-01' },
  { id: '19', name: 'Gotablo', client: 'Gotablo Tech', type: 'Technology', platforms: ['Google Ads', 'Meta Ads'], manager: 'Karan Singh', budget: '₹14L', budgetUsed: 76, status: 'Budget Warning', spend: '₹11.8L', revenue: '₹47.2L', leads: 3100, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '20', name: 'Grit & Flair', client: 'Grit & Flair Co', type: 'Creative', platforms: ['Google Ads', 'Meta Ads'], manager: 'Pooja Verma', budget: '₹28L', budgetUsed: 78, status: 'Budget Warning', spend: '₹24.0L', revenue: '₹96.1L', leads: 6340, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '21', name: "Massu's", client: "Massu's Kitchen", type: 'F&B', platforms: ['Google Ads', 'Meta Ads'], manager: 'Ananya Patel', budget: '₹5L', budgetUsed: 78, status: 'Budget Warning', spend: '₹4.5L', revenue: '₹17.9L', leads: 1184, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '22', name: 'Helios Orthojoint', client: 'Helios Medical', type: 'Healthcare', platforms: ['Google Ads'], manager: 'Rahul Kumar', budget: '₹2L', budgetUsed: 75, status: 'Active', spend: '₹1.7L', revenue: '₹6.9L', leads: 452, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-06-01', updatedAt: '2026-04-01' },
  { id: '23', name: 'HRX', client: 'HRX Fitness', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads'], manager: 'Sanya Malhotra', budget: '₹35L', budgetUsed: 85, status: 'Budget Warning', spend: '₹32.4L', revenue: '₹129.6L', leads: 8540, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '24', name: 'Icosano', client: 'Icosano Biotech', type: 'Healthcare', platforms: ['Google Ads'], manager: 'Vikram Nair', budget: '₹10L', budgetUsed: 82, status: 'Active', spend: '₹9.0L', revenue: '₹35.9L', leads: 2364, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '25', name: "Kalyan Women's Hospital", client: 'Kalyan Healthcare', type: 'Healthcare', platforms: ['Google Ads', 'Meta Ads'], manager: 'Priya Sharma', budget: '₹4L', budgetUsed: 78, status: 'Active', spend: '₹3.5L', revenue: '₹13.9L', leads: 914, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-05-01', updatedAt: '2026-04-01' },
  { id: '26', name: 'Launch Car Scanner', client: 'Launch Diagnostics', type: 'Automotive', platforms: ['Google Ads'], manager: 'Karan Singh', budget: '₹5L', budgetUsed: 68, status: 'Active', spend: '₹3.9L', revenue: '₹15.7L', leads: 1035, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '27', name: 'Link Publishers', client: 'Link Media', type: 'Publishing', platforms: ['Google Ads', 'Meta Ads'], manager: 'Tarun Bhat', budget: '₹9L', budgetUsed: 80, status: 'Budget Warning', spend: '₹7.8L', revenue: '₹31.4L', leads: 2066, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '28', name: 'Lotus Lifestyle', client: 'Lotus Group', type: 'Real Estate', platforms: ['Google Ads', 'Meta Ads'], manager: 'Rohit Agarwal', budget: '₹4L', budgetUsed: 82, status: 'Active', spend: '₹3.7L', revenue: '₹14.7L', leads: 970, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '29', name: 'Menu Ads', client: 'Menu Digital', type: 'Marketing', platforms: ['Meta Ads'], manager: 'Ananya Patel', budget: '₹0.1L', budgetUsed: 4, status: 'Budget Warning', spend: '₹0.004L', revenue: '₹0.02L', leads: 1, cpl: '₹425', roas: '4.0x', country: 'India', createdAt: '2026-02-01', updatedAt: '2026-04-01' },
  { id: '30', name: 'Mithila Burn Center', client: 'Mithila Hospital', type: 'Healthcare', platforms: ['Google Ads'], manager: 'Rahul Kumar', budget: '₹1L', budgetUsed: 42, status: 'Budget Warning', spend: '₹0.5L', revenue: '₹2.0L', leads: 134, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-07-01', updatedAt: '2026-04-01' },
  { id: '31', name: 'Next Store', client: 'Next Retail', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Amit Mehta', budget: '₹62L', budgetUsed: 85, status: 'Active', spend: '₹57.3L', revenue: '₹229.1L', leads: 15090, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '32', name: 'Nihar Netralaya', client: 'Nihar Eye Care', type: 'Healthcare', platforms: ['Google Ads'], manager: 'Priya Sharma', budget: '₹3L', budgetUsed: 60, status: 'Active', spend: '₹2.1L', revenue: '₹8.2L', leads: 542, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '33', name: 'NX Villa', client: 'NX Properties', type: 'Real Estate', platforms: ['Google Ads', 'Meta Ads'], manager: 'Vikram Nair', budget: '₹4L', budgetUsed: 78, status: 'Active', spend: '₹3.5L', revenue: '₹13.8L', leads: 910, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '34', name: 'Olzam', client: 'Olzam Global', type: 'Technology', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Karan Singh', budget: '₹50L', budgetUsed: 85, status: 'Active', spend: '₹46.6L', revenue: '₹186.5L', leads: 12290, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '35', name: 'Olavl', client: 'Olavl Wellness', type: 'Healthcare', platforms: ['Google Ads', 'Meta Ads'], manager: 'Pooja Verma', budget: '₹30L', budgetUsed: 80, status: 'Budget Warning', spend: '₹26.2L', revenue: '₹104.6L', leads: 6900, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '36', name: 'Panchamrut Skyz', client: 'Panchamrut Realty', type: 'Real Estate', platforms: ['Google Ads'], manager: 'Sanya Malhotra', budget: '₹1L', budgetUsed: 38, status: 'Budget Warning', spend: '₹0.42L', revenue: '₹1.7L', leads: 112, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-09-01', updatedAt: '2026-04-01' },
  { id: '37', name: 'Parisar 80', client: 'Parisar Developers', type: 'Real Estate', platforms: ['Google Ads'], manager: 'Rohit Agarwal', budget: '₹1L', budgetUsed: 38, status: 'Budget Warning', spend: '₹0.42L', revenue: '₹1.7L', leads: 112, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-09-01', updatedAt: '2026-04-01' },
  { id: '38', name: 'Parkview Prism', client: 'Parkview Realty', type: 'Real Estate', platforms: ['Google Ads', 'Meta Ads'], manager: 'Tarun Bhat', budget: '₹5L', budgetUsed: 68, status: 'Active', spend: '₹3.9L', revenue: '₹15.5L', leads: 1020, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '39', name: 'Plants World', client: 'Plants World Pvt', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads'], manager: 'Ananya Patel', budget: '₹18L', budgetUsed: 78, status: 'Budget Warning', spend: '₹15.6L', revenue: '₹62.4L', leads: 4116, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '40', name: 'Proshare', client: 'Proshare Finance', type: 'Finance', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Amit Mehta', budget: '₹48L', budgetUsed: 80, status: 'Active', spend: '₹42.0L', revenue: '₹168.1L', leads: 11080, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '41', name: 'Puja IVF Clinic', client: 'Puja Healthcare', type: 'Healthcare', platforms: ['Google Ads'], manager: 'Priya Sharma', budget: '₹7L', budgetUsed: 75, status: 'Active', spend: '₹5.9L', revenue: '₹23.4L', leads: 1544, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '42', name: 'Riverway NX', client: 'Riverway Properties', type: 'Real Estate', platforms: ['Google Ads'], manager: 'Vikram Nair', budget: '₹1L', budgetUsed: 68, status: 'Active', spend: '₹0.76L', revenue: '₹3.1L', leads: 202, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '43', name: 'Segal Lifestyle', client: 'Segal Group', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads'], manager: 'Karan Singh', budget: '₹4L', budgetUsed: 68, status: 'Active', spend: '₹3.1L', revenue: '₹12.3L', leads: 810, cpl: '₹380', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '44', name: 'Squareroot', client: 'Squareroot Tech', type: 'Technology', platforms: ['Google Ads', 'Meta Ads'], manager: 'Pooja Verma', budget: '₹18L', budgetUsed: 78, status: 'Active', spend: '₹15.4L', revenue: '₹61.4L', leads: 4048, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '45', name: 'Srees Tours', client: 'Srees Travel', type: 'Travel', platforms: ['Google Ads'], manager: 'Sanya Malhotra', budget: '₹0.5L', budgetUsed: 8, status: 'Budget Warning', spend: '₹0.04L', revenue: '₹0.16L', leads: 11, cpl: '₹381', roas: '4.0x', country: 'India', createdAt: '2025-10-01', updatedAt: '2026-04-01' },
  { id: '46', name: 'SSL2Buy', client: 'SSL2Buy Inc', type: 'Technology', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Rohit Agarwal', budget: '₹50L', budgetUsed: 82, status: 'Active', spend: '₹44.9L', revenue: '₹179.5L', leads: 11830, cpl: '₹379', roas: '4.0x', country: 'USA', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '47', name: 'Thermista', client: 'Thermista HVAC', type: 'Industrial', platforms: ['Google Ads'], manager: 'Tarun Bhat', budget: '₹2L', budgetUsed: 82, status: 'Active', spend: '₹1.9L', revenue: '₹7.5L', leads: 497, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-06-01', updatedAt: '2026-04-01' },
  { id: '48', name: 'TitSpy', client: 'TitSpy Analytics', type: 'Technology', platforms: ['Google Ads', 'Meta Ads'], manager: 'Amit Mehta', budget: '₹45L', budgetUsed: 82, status: 'Active', spend: '₹40.4L', revenue: '₹161.8L', leads: 10660, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '49', name: 'Tools4Trade', client: 'Tools4Trade Ltd', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Karan Singh', budget: '₹140L', budgetUsed: 82, status: 'Active', spend: '₹124.4L', revenue: '₹497.8L', leads: 32810, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '50', name: 'Trupply', client: 'Trupply Supply', type: 'E-Commerce', platforms: ['Google Ads', 'Meta Ads', 'Bing Ads'], manager: 'Priya Sharma', budget: '₹95L', budgetUsed: 82, status: 'Active', spend: '₹86.3L', revenue: '₹345.4L', leads: 22770, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '51', name: 'V3Cube', client: 'V3Cube Solutions', type: 'Technology', platforms: ['Google Ads', 'Meta Ads'], manager: 'Vikram Nair', budget: '₹12L', budgetUsed: 80, status: 'Active', spend: '₹10.98L', revenue: '₹43.9L', leads: 2896, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '52', name: 'Watermain Supply', client: 'Watermain Holdings', type: 'Industrial', platforms: ['Google Ads', 'Meta Ads'], manager: 'Pooja Verma', budget: '₹30L', budgetUsed: 82, status: 'Active', spend: '₹27.3L', revenue: '₹109.2L', leads: 7200, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '53', name: 'Zee Overseas', client: 'Zee Global', type: 'Import/Export', platforms: ['Google Ads', 'Meta Ads'], manager: 'Sanya Malhotra', budget: '₹22L', budgetUsed: 80, status: 'Active', spend: '₹19.5L', revenue: '₹78.2L', leads: 5154, cpl: '₹379', roas: '4.0x', country: 'India', createdAt: '2025-04-01', updatedAt: '2026-04-01' },
  { id: '54', name: 'Zynex', client: 'Zynex Digital', type: 'Technology', platforms: ['Meta Ads'], manager: 'Rohit Agarwal', budget: '₹0.1L', budgetUsed: 0, status: 'Budget Warning', spend: '₹0L', revenue: '₹0L', leads: 0, cpl: '₹0', roas: '0x', country: 'India', createdAt: '2026-03-01', updatedAt: '2026-04-01' },
];

export const performanceEntries: PerformanceEntry[] = [
  { id: '1', date: '01 Apr', project: 'Prestige Fields', platform: 'Google Ads', spend: 48200, leads: 128, cpl: 376, revenue: 192000, roas: 3.98 },
  { id: '2', date: '01 Apr', project: 'Brigade Orchards', platform: 'Meta Ads', spend: 32500, leads: 96, cpl: 338, revenue: 136800, roas: 4.21 },
  { id: '3', date: '01 Apr', project: 'Lodha Palava Phase 3', platform: 'Bing Ads', spend: 18900, leads: 44, cpl: 429, revenue: 72400, roas: 3.83 },
  { id: '4', date: '31 Mar', project: 'Sobha Acres', platform: 'Google Ads', spend: 41600, leads: 110, cpl: 378, revenue: 174200, roas: 4.19 },
  { id: '5', date: '31 Mar', project: 'DLF Midtown Gurgaon', platform: 'Meta Ads', spend: 28400, leads: 78, cpl: 364, revenue: 112000, roas: 3.94 },
  { id: '6', date: '31 Mar', project: 'Godrej Reserve', platform: 'Google Ads', spend: 35200, leads: 92, cpl: 383, revenue: 148400, roas: 4.22 },
  { id: '7', date: '30 Mar', project: 'Manipal Health', platform: 'Meta Ads', spend: 22100, leads: 62, cpl: 356, revenue: 88400, roas: 4.0 },
  { id: '8', date: '30 Mar', project: 'BITS Pilani Admissions', platform: 'Google Ads', spend: 15600, leads: 48, cpl: 325, revenue: 62400, roas: 4.0 },
  { id: '9', date: '30 Mar', project: 'Prestige Fields', platform: 'Meta Ads', spend: 38900, leads: 104, cpl: 374, revenue: 155600, roas: 4.0 },
  { id: '10', date: '29 Mar', project: 'Tata La Vida', platform: 'Google Ads', spend: 19800, leads: 52, cpl: 381, revenue: 79200, roas: 4.0 },
  { id: '11', date: '29 Mar', project: 'Brigade Orchards', platform: 'Google Ads', spend: 27300, leads: 74, cpl: 369, revenue: 109200, roas: 4.0 },
  { id: '12', date: '29 Mar', project: 'Mahindra Eden', platform: 'Meta Ads', spend: 21500, leads: 58, cpl: 371, revenue: 86000, roas: 4.0 },
];

export const roles: Role[] = [
  { id: '1', name: 'Admin', type: 'System', userCount: 2, permissions: {
    View_dashboard: 'Full', View_users: 'Full', Create_users: 'Full', Edit_users: 'Full', View_roles: 'Full', Create_roles: 'Full', Edit_roles: 'Full',
    View_projects: 'Full', Create_projects: 'Full', Edit_projects: 'Full', Delete_projects: 'Full', View_platforms: 'Full',
    View_performance_entries: 'Full', Create_performance_entries: 'Full', Edit_performance_entries: 'Full', Delete_performance_entries: 'Full',
    Team_spend: 'Full', Spend_chart: 'Full', Monthly_spend: 'Full', Team_spend_report: 'Full', Spend_chart_report: 'Full',
    Project_spend_report: 'Full', Quarterly_spend_report: 'Full', View_reports: 'Full', Platform_spend_report: 'Full',
    Export_performance_entries: 'Full', Import_performance_entries: 'Full'
  }},
  { id: '2', name: 'Client', type: 'Custom', userCount: 3, permissions: {
    View_dashboard: 'View', View_platforms: 'View'
  }},
  { id: '3', name: 'Manager', type: 'Custom', userCount: 6, permissions: {
    View_dashboard: 'View', View_users: 'View', Create_users: 'Full', Edit_users: 'Full', Delete_users: 'Full',
    View_projects: 'View', Create_projects: 'Full', Edit_projects: 'Full', Delete_projects: 'Full', View_platforms: 'View'
  }},
  { id: '4', name: 'Super-admin', type: 'System', userCount: 1, permissions: {
    View_dashboard: 'Full', Manage_dashboard: 'Full', View_users: 'Full', Create_users: 'Full', Edit_users: 'Full', Delete_users: 'Full',
    View_roles: 'Full', Create_roles: 'Full', Edit_roles: 'Full', Delete_roles: 'Full',
    View_projects: 'Full', Create_projects: 'Full', Edit_projects: 'Full', Delete_projects: 'Full',
    View_platforms: 'Full', Edit_platforms: 'Full', Delete_platforms: 'Full',
    View_performance_entries: 'Full', Create_performance_entries: 'Full', Edit_performance_entries: 'Full', Delete_performance_entries: 'Full',
    Team_spend: 'Full', Spend_chart: 'Full', Monthly_spend: 'Full', Quarterly_spend: 'Full',
    Team_spend_report: 'Full', Spend_chart_report: 'Full', Project_spend_report: 'Full',
    View_reports: 'Full', Platform_spend_report: 'Full',
    Export_performance_entries: 'Full', Import_performance_entries: 'Full', View_email_histories: 'Full'
  }},
  { id: '5', name: 'User', type: 'Custom', userCount: 12, permissions: {
    View_dashboard: 'View', View_performance_entries: 'View', Spend_chart: 'View', Monthly_spend: 'View'
  }},
];

export const notifications: Notification[] = [
  { id: '1', message: '3 projects with budget overrun (>95%)', type: 'warning', time: '5 min ago', read: false },
  { id: '2', message: '5 new leads imported from Meta (Prestige)', type: 'info', time: '2 hr ago', read: false },
  { id: '3', message: 'Bing Ads token expiring in 2 days', type: 'error', time: '10 min ago', read: false },
  { id: '4', message: 'Monthly report generated for March 2026', type: 'success', time: '1 day ago', read: true },
  { id: '5', message: 'New user Meera Reddy invited', type: 'info', time: '2 days ago', read: true },
];

export const chartData = {
  performanceTrend: [
    { month: 'Apr 2025', spend: 18.5, revenue: 72.4, leads: 4800, roas: 3.9, cpa: 385 },
    { month: 'May 2025', spend: 22.3, revenue: 86.1, leads: 5600, roas: 3.86, cpa: 398 },
    { month: 'Jun 2025', spend: 26.8, revenue: 101.2, leads: 6900, roas: 3.77, cpa: 388 },
    { month: 'Jul 2025', spend: 28.4, revenue: 108.5, leads: 7200, roas: 3.82, cpa: 394 },
    { month: 'Aug 2025', spend: 30.1, revenue: 115.8, leads: 7800, roas: 3.85, cpa: 386 },
    { month: 'Sep 2025', spend: 32.5, revenue: 128.4, leads: 8400, roas: 3.95, cpa: 387 },
    { month: 'Oct 2025', spend: 34.8, revenue: 136.2, leads: 9000, roas: 3.91, cpa: 387 },
    { month: 'Nov 2025', spend: 36.2, revenue: 144.8, leads: 9200, roas: 4.0, cpa: 394 },
    { month: 'Dec 2025', spend: 38.6, revenue: 156.4, leads: 10100, roas: 4.05, cpa: 382 },
    { month: 'Jan 2026', spend: 42.1, revenue: 168.4, leads: 11200, roas: 4.0, cpa: 376 },
    { month: 'Feb 2026', spend: 44.5, revenue: 172.8, leads: 11800, roas: 3.88, cpa: 377 },
    { month: 'Mar 2026', spend: 48.2, revenue: 183.0, leads: 12840, roas: 3.8, cpa: 375 },
  ],
  quarterlySpend: [
    { quarter: 'Q1 (Apr-Jun 2025)', spend: 67.6, revenue: 259.7, users: ['Amit Mehta', 'Priya Sharma', 'Vikram Nair', 'Rahul Kumar', 'Ananya Patel', 'Karan Singh'] },
    { quarter: 'Q2 (Jul-Sep 2025)', spend: 91.0, revenue: 352.7, users: ['Amit Mehta', 'Priya Sharma', 'Vikram Nair', 'Rahul Kumar', 'Ananya Patel', 'Karan Singh'] },
    { quarter: 'Q3 (Oct-Dec 2025)', spend: 109.6, revenue: 437.4, users: ['Amit Mehta', 'Priya Sharma', 'Vikram Nair', 'Rahul Kumar', 'Ananya Patel', 'Karan Singh'] },
    { quarter: 'Q4 (Jan-Mar 2026)', spend: 134.8, revenue: 524.2, users: ['Amit Mehta', 'Priya Sharma', 'Vikram Nair', 'Rahul Kumar', 'Ananya Patel', 'Karan Singh'] },
  ],
  platformSpendShare: [
    { name: 'Google Ads', value: 46, spend: '₹22.4L' },
    { name: 'Meta Ads', value: 35, spend: '₹16.8L' },
    { name: 'Bing Ads', value: 12, spend: '₹5.9L' },
    { name: 'LinkedIn', value: 7, spend: '₹3.1L' },
  ],
  userMonthlySpend: [
    { name: 'Amit Mehta', apr: 3.88, may: 6.82, jun: 7.17, jul: 9.27, aug: 7.94, sep: 9.09, oct: 9.05, nov: 9.94, dec: 11.76, jan: 8.63, feb: 5.83, mar: 5.21, total: 94.59 },
    { name: 'Priya Sharma', apr: 19.85, may: 19.63, jun: 16.21, jul: 17.67, aug: 13.43, sep: 14.99, oct: 20.60, nov: 20.48, dec: 20.82, jan: 23.94, feb: 14.63, mar: 5.90, total: 208.14 },
    { name: 'Vikram Nair', apr: 2.59, may: 1.72, jun: 3.18, jul: 5.35, aug: 6.22, sep: 4.04, oct: 4.55, nov: 6.87, dec: 9.42, jan: 10.74, feb: 10.83, mar: 12.91, total: 78.42 },
    { name: 'Rahul Kumar', apr: 5.01, may: 4.11, jun: 5.06, jul: 3.06, aug: 6.15, sep: 6.95, oct: 6.53, nov: 7.37, dec: 10.01, jan: 11.48, feb: 6.88, mar: 7.19, total: 79.78 },
    { name: 'Ananya Patel', apr: 6.57, may: 5.65, jun: 5.89, jul: 6.19, aug: 6.35, sep: 6.50, oct: 7.04, nov: 6.96, dec: 8.64, jan: 10.62, feb: 8.41, mar: 6.28, total: 85.10 },
    { name: 'Karan Singh', apr: 4.32, may: 5.12, jun: 4.89, jul: 5.78, aug: 7.21, sep: 6.34, oct: 7.89, nov: 8.45, dec: 9.12, jan: 10.23, feb: 7.56, mar: 6.89, total: 83.80 },
  ],
  quarterlyUserSpend: [
    { name: 'Amit Mehta', q1: 17.87, q2: 26.30, q3: 30.75, q4: 19.67, total: 94.59 },
    { name: 'Priya Sharma', q1: 55.69, q2: 46.09, q3: 61.90, q4: 44.47, total: 208.14 },
    { name: 'Vikram Nair', q1: 7.49, q2: 15.61, q3: 20.84, q4: 34.48, total: 78.42 },
    { name: 'Rahul Kumar', q1: 14.18, q2: 16.16, q3: 21.91, q4: 25.55, total: 79.78 },
    { name: 'Ananya Patel', q1: 18.11, q2: 19.04, q3: 22.64, q4: 25.31, total: 85.10 },
    { name: 'Karan Singh', q1: 14.33, q2: 19.33, q3: 25.46, q4: 24.68, total: 83.80 },
  ],
};

export const platformActiveUsers: Record<string, number> = {
  'Google Ads': 8,
  'Meta Ads': 6,
  'Bing Ads': 3,
  'LinkedIn Ads': 2,
};

// ========== PLATFORM TAB CHART DATA ==========
export const platformChartData = {
  performanceTrend: [
    { month: 'Apr 2025', google: 8.5, meta: 6.2, bing: 2.4, linkedin: 1.4 },
    { month: 'May 2025', google: 10.2, meta: 7.5, bing: 2.8, linkedin: 1.8 },
    { month: 'Jun 2025', google: 12.3, meta: 9.1, bing: 3.2, linkedin: 2.2 },
    { month: 'Jul 2025', google: 13.0, meta: 9.8, bing: 3.4, linkedin: 2.2 },
    { month: 'Aug 2025', google: 13.8, meta: 10.4, bing: 3.6, linkedin: 2.3 },
    { month: 'Sep 2025', google: 15.0, meta: 11.2, bing: 3.8, linkedin: 2.5 },
    { month: 'Oct 2025', google: 16.0, meta: 12.0, bing: 4.2, linkedin: 2.6 },
    { month: 'Nov 2025', google: 16.6, meta: 12.8, bing: 4.3, linkedin: 2.5 },
    { month: 'Dec 2025', google: 17.8, meta: 13.5, bing: 4.6, linkedin: 2.7 },
    { month: 'Jan 2026', google: 19.4, meta: 14.8, bing: 5.0, linkedin: 2.9 },
    { month: 'Feb 2026', google: 20.5, meta: 15.4, bing: 5.4, linkedin: 3.2 },
    { month: 'Mar 2026', google: 22.2, meta: 16.6, bing: 5.8, linkedin: 3.6 },
  ],
  quarterlySpend: [
    { quarter: 'Q1 (Apr-Jun)', google: 31.0, meta: 22.8, bing: 8.4, linkedin: 5.4 },
    { quarter: 'Q2 (Jul-Sep)', google: 41.8, meta: 31.4, bing: 10.8, linkedin: 7.0 },
    { quarter: 'Q3 (Oct-Dec)', google: 50.4, meta: 38.3, bing: 13.1, linkedin: 7.8 },
    { quarter: 'Q4 (Jan-Mar)', google: 62.1, meta: 46.8, bing: 16.2, linkedin: 9.7 },
  ],
  platformMonthlyDetails: [
    { name: 'Google Ads', apr: 8.5, may: 10.2, jun: 12.3, jul: 13.0, aug: 13.8, sep: 15.0, oct: 16.0, nov: 16.6, dec: 17.8, jan: 19.4, feb: 20.5, mar: 22.2, total: 185.3 },
    { name: 'Meta Ads', apr: 6.2, may: 7.5, jun: 9.1, jul: 9.8, aug: 10.4, sep: 11.2, oct: 12.0, nov: 12.8, dec: 13.5, jan: 14.8, feb: 15.4, mar: 16.6, total: 139.3 },
    { name: 'Bing Ads', apr: 2.4, may: 2.8, jun: 3.2, jul: 3.4, aug: 3.6, sep: 3.8, oct: 4.2, nov: 4.3, dec: 4.6, jan: 5.0, feb: 5.4, mar: 5.8, total: 48.5 },
    { name: 'LinkedIn Ads', apr: 1.4, may: 1.8, jun: 2.2, jul: 2.2, aug: 2.3, sep: 2.5, oct: 2.6, nov: 2.5, dec: 2.7, jan: 2.9, feb: 3.2, mar: 3.6, total: 29.9 },
  ],
  quarterlyPlatformSpend: [
    { name: 'Google Ads', q1: 31.0, q2: 41.8, q3: 50.4, q4: 62.1, total: 185.3 },
    { name: 'Meta Ads', q1: 22.8, q2: 31.4, q3: 38.3, q4: 46.8, total: 139.3 },
    { name: 'Bing Ads', q1: 8.4, q2: 10.8, q3: 13.1, q4: 16.2, total: 48.5 },
    { name: 'LinkedIn Ads', q1: 5.4, q2: 7.0, q3: 7.8, q4: 9.7, total: 29.9 },
  ],
};

// ========== PROJECT TAB CHART DATA ==========
export const projectChartData = {
  performanceTrend: [
    { month: 'Apr 2025', spend: 18.5, revenue: 72.4, leads: 4800, roas: 3.9 },
    { month: 'May 2025', spend: 22.3, revenue: 86.1, leads: 5600, roas: 3.86 },
    { month: 'Jun 2025', spend: 26.8, revenue: 101.2, leads: 6900, roas: 3.77 },
    { month: 'Jul 2025', spend: 28.4, revenue: 108.5, leads: 7200, roas: 3.82 },
    { month: 'Aug 2025', spend: 30.1, revenue: 115.8, leads: 7800, roas: 3.85 },
    { month: 'Sep 2025', spend: 32.5, revenue: 128.4, leads: 8400, roas: 3.95 },
    { month: 'Oct 2025', spend: 34.8, revenue: 136.2, leads: 9000, roas: 3.91 },
    { month: 'Nov 2025', spend: 36.2, revenue: 144.8, leads: 9200, roas: 4.0 },
    { month: 'Dec 2025', spend: 38.6, revenue: 156.4, leads: 10100, roas: 4.05 },
    { month: 'Jan 2026', spend: 42.1, revenue: 168.4, leads: 11200, roas: 4.0 },
    { month: 'Feb 2026', spend: 44.5, revenue: 172.8, leads: 11800, roas: 3.88 },
    { month: 'Mar 2026', spend: 48.2, revenue: 183.0, leads: 12840, roas: 3.8 },
  ],
  quarterlySpend: [
    { quarter: 'Q1 (Apr-Jun)', spend: 67.6, revenue: 259.7 },
    { quarter: 'Q2 (Jul-Sep)', spend: 91.0, revenue: 352.7 },
    { quarter: 'Q3 (Oct-Dec)', spend: 109.6, revenue: 437.4 },
    { quarter: 'Q4 (Jan-Mar)', spend: 134.8, revenue: 524.2 },
  ],
  projectMonthlyDetails: [
    { name: 'Prestige Fields', apr: 3.2, may: 4.1, jun: 4.8, jul: 5.2, aug: 5.6, sep: 6.1, oct: 6.5, nov: 7.0, dec: 7.5, jan: 8.2, feb: 8.8, mar: 9.2, total: 76.2 },
    { name: 'Brigade Orchards', apr: 2.8, may: 3.5, jun: 4.2, jul: 4.5, aug: 4.9, sep: 5.3, oct: 5.7, nov: 6.1, dec: 6.5, jan: 7.0, feb: 7.4, mar: 7.8, total: 65.7 },
    { name: 'Lodha Palava Phase 3', apr: 2.1, may: 2.6, jun: 3.1, jul: 3.4, aug: 3.7, sep: 4.0, oct: 4.3, nov: 4.6, dec: 5.0, jan: 5.5, feb: 5.9, mar: 6.4, total: 50.6 },
    { name: 'Sobha Acres', apr: 1.8, may: 2.2, jun: 2.6, jul: 2.8, aug: 3.0, sep: 3.3, oct: 3.6, nov: 3.9, dec: 4.2, jan: 4.6, feb: 4.9, mar: 5.1, total: 42.0 },
    { name: 'DLF Midtown', apr: 1.5, may: 1.9, jun: 2.2, jul: 2.4, aug: 2.6, sep: 2.8, oct: 3.0, nov: 3.2, dec: 3.5, jan: 3.8, feb: 4.1, mar: 4.7, total: 35.7 },
    { name: 'Godrej Reserve', apr: 1.2, may: 1.5, jun: 1.8, jul: 2.0, aug: 2.2, sep: 2.4, oct: 2.6, nov: 2.8, dec: 3.0, jan: 3.3, feb: 3.5, mar: 3.8, total: 30.1 },
  ],
  quarterlyProjectSpend: [
    { name: 'Prestige Fields', q1: 12.1, q2: 16.9, q3: 21.0, q4: 26.2, total: 76.2 },
    { name: 'Brigade Orchards', q1: 10.5, q2: 14.7, q3: 18.3, q4: 22.2, total: 65.7 },
    { name: 'Lodha Palava Phase 3', q1: 7.8, q2: 11.1, q3: 13.9, q4: 17.8, total: 50.6 },
    { name: 'Sobha Acres', q1: 6.6, q2: 9.1, q3: 11.7, q4: 14.6, total: 42.0 },
    { name: 'DLF Midtown', q1: 5.6, q2: 7.8, q3: 9.7, q4: 12.6, total: 35.7 },
    { name: 'Godrej Reserve', q1: 4.5, q2: 6.6, q3: 8.4, q4: 10.6, total: 30.1 },
  ],
};
