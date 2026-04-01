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
  { id: '1', name: 'Prestige Fields', client: 'Prestige Group', type: 'Real Estate', platforms: ['Google Ads', 'Meta Ads'], manager: 'Amit Mehta', budget: '₹5L', budgetUsed: 92, status: 'Budget Warning', spend: '₹9.2L', revenue: '₹37.1L', leads: 2480, cpl: '₹371', roas: '4.03x', country: 'India', createdAt: '2025-11-15', updatedAt: '2026-04-01' },
  { id: '2', name: 'Brigade Orchards', client: 'Brigade Realty', type: 'Real Estate', platforms: ['Google Ads'], manager: 'Priya Sharma', budget: '₹4L', budgetUsed: 65, status: 'Active', spend: '₹7.8L', revenue: '₹30.2L', leads: 2120, cpl: '₹368', roas: '3.87x', country: 'India', createdAt: '2025-12-01', updatedAt: '2026-03-30' },
  { id: '3', name: 'Lodha Palava Phase 3', client: 'Lodha Developers', type: 'Real Estate', platforms: ['Meta Ads'], manager: 'Vikram Nair', budget: '₹3.5L', budgetUsed: 45, status: 'Active', spend: '₹6.4L', revenue: '₹22.9L', leads: 1680, cpl: '₹381', roas: '3.58x', country: 'India', createdAt: '2026-01-10', updatedAt: '2026-03-31' },
  { id: '4', name: 'Sobha Acres', client: 'Sobha Ltd', type: 'Real Estate', platforms: ['Google Ads'], manager: 'Rahul Kumar', budget: '₹2.8L', budgetUsed: 78, status: 'Active', spend: '₹5.1L', revenue: '₹19.8L', leads: 1340, cpl: '₹381', roas: '3.88x', country: 'India', createdAt: '2026-01-20', updatedAt: '2026-04-01' },
  { id: '5', name: 'DLF Midtown Gurgaon', client: 'DLF Homes', type: 'Real Estate', platforms: ['Meta Ads'], manager: 'Priya Sharma', budget: '₹2.2L', budgetUsed: 30, status: 'Active', spend: '₹4.7L', revenue: '₹13.2L', leads: 980, cpl: '₹480', roas: '2.81x', country: 'India', createdAt: '2026-02-01', updatedAt: '2026-03-28' },
  { id: '6', name: 'Godrej Reserve', client: 'Godrej Properties', type: 'Real Estate', platforms: ['Google Ads', 'LinkedIn Ads'], manager: 'Amit Mehta', budget: '₹4.5L', budgetUsed: 55, status: 'Active', spend: '₹3.8L', revenue: '₹15.2L', leads: 920, cpl: '₹413', roas: '4.0x', country: 'India', createdAt: '2026-02-15', updatedAt: '2026-04-01' },
  { id: '7', name: 'Manipal Health', client: 'Manipal Hospitals', type: 'Healthcare', platforms: ['Google Ads', 'Meta Ads'], manager: 'Vikram Nair', budget: '₹3L', budgetUsed: 60, status: 'Active', spend: '₹2.9L', revenue: '₹11.6L', leads: 780, cpl: '₹372', roas: '4.0x', country: 'India', createdAt: '2026-01-05', updatedAt: '2026-03-31' },
  { id: '8', name: 'BITS Pilani Admissions', client: 'BITS Pilani', type: 'Education', platforms: ['Google Ads', 'Bing Ads'], manager: 'Karan Singh', budget: '₹2L', budgetUsed: 40, status: 'Active', spend: '₹1.8L', revenue: '₹7.2L', leads: 560, cpl: '₹321', roas: '4.0x', country: 'India', createdAt: '2026-03-01', updatedAt: '2026-04-01' },
  { id: '9', name: 'Mahindra Eden', client: 'Mahindra Lifespace', type: 'Real Estate', platforms: ['Meta Ads'], manager: 'Ananya Patel', budget: '₹3.2L', budgetUsed: 50, status: 'Active', spend: '₹2.4L', revenue: '₹9.6L', leads: 640, cpl: '₹375', roas: '4.0x', country: 'India', createdAt: '2026-02-20', updatedAt: '2026-03-30' },
  { id: '10', name: 'Tata La Vida', client: 'Tata Housing', type: 'Real Estate', platforms: ['Google Ads', 'Meta Ads'], manager: 'Pooja Verma', budget: '₹5L', budgetUsed: 35, status: 'Active', spend: '₹2.1L', revenue: '₹8.4L', leads: 520, cpl: '₹404', roas: '4.0x', country: 'India', createdAt: '2026-03-10', updatedAt: '2026-04-01' },
  { id: '11', name: 'Puravankara Zenium', client: 'Puravankara', type: 'Real Estate', platforms: ['Google Ads'], manager: 'Sanya Malhotra', budget: '₹2.5L', budgetUsed: 70, status: 'Active', spend: '₹1.9L', revenue: '₹7.6L', leads: 480, cpl: '₹396', roas: '4.0x', country: 'India', createdAt: '2026-01-25', updatedAt: '2026-03-31' },
  { id: '12', name: 'Embassy Springs', client: 'Embassy Group', type: 'Real Estate', platforms: ['LinkedIn Ads', 'Google Ads'], manager: 'Rohit Agarwal', budget: '₹4L', budgetUsed: 25, status: 'On Hold', spend: '₹1.2L', revenue: '₹4.8L', leads: 320, cpl: '₹375', roas: '4.0x', country: 'India', createdAt: '2025-12-15', updatedAt: '2026-03-15' },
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
  { id: '1', name: 'Super Admin', type: 'System', userCount: 1, permissions: { Dashboard: 'Full', Users: 'Full', Roles: 'Full', Platforms: 'Full', Projects: 'Full', Performance: 'Full', Reports: 'Full', Settings: 'Full', Connectors: 'Full' } },
  { id: '2', name: 'Account Manager', type: 'Custom', userCount: 6, permissions: { Dashboard: 'View', Users: 'View', Roles: 'None', Platforms: 'View', Projects: 'Full', Performance: 'Full', Reports: 'View', Settings: 'View', Connectors: 'Full' } },
  { id: '3', name: 'Media Buyer', type: 'Custom', userCount: 10, permissions: { Dashboard: 'View', Users: 'None', Roles: 'None', Platforms: 'View', Projects: 'View', Performance: 'Full', Reports: 'View', Settings: 'None', Connectors: 'None' } },
  { id: '4', name: 'Data Analyst', type: 'Custom', userCount: 5, permissions: { Dashboard: 'View', Users: 'None', Roles: 'None', Platforms: 'View', Projects: 'View', Performance: 'View', Reports: 'Full', Settings: 'None', Connectors: 'None' } },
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
    { month: 'Oct', spend: 32, revenue: 128, leads: 8400 },
    { month: 'Nov', spend: 36, revenue: 144, leads: 9200 },
    { month: 'Dec', spend: 38, revenue: 156, leads: 10100 },
    { month: 'Jan', spend: 42, revenue: 168, leads: 11200 },
    { month: 'Feb', spend: 44, revenue: 172, leads: 11800 },
    { month: 'Mar', spend: 46, revenue: 178, leads: 12400 },
    { month: 'Apr', spend: 48, revenue: 183, leads: 12840 },
  ],
  quarterlySpend: [
    { quarter: 'Q1 2025', spend: 98, revenue: 392 },
    { quarter: 'Q2 2025', spend: 112, revenue: 448 },
    { quarter: 'Q3 2025', spend: 106, revenue: 428 },
    { quarter: 'Q4 2025', spend: 122, revenue: 502 },
    { quarter: 'Q1 2026', spend: 132, revenue: 518 },
  ],
  platformSpendShare: [
    { name: 'Google Ads', value: 46, spend: '₹22.4L' },
    { name: 'Meta Ads', value: 35, spend: '₹16.8L' },
    { name: 'Bing Ads', value: 12, spend: '₹5.9L' },
    { name: 'LinkedIn', value: 7, spend: '₹3.1L' },
  ],
};
