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
