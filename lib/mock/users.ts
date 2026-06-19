export type UserStatus = 'Active' | 'Inactive' | 'Pending';
export type UserRole = 'Super Admin' | 'Admin' | 'BLM' | 'Finance' | 'Control Owner' | 'Viewer';

export interface User {
  id: string;
  sn: number;
  fullName: string;
  email: string;
  role: UserRole;
  company: string;
  country: string;
  lastLogin: string;
  status: UserStatus;
}

export interface Role {
  id: string;
  name: UserRole;
  description: string;
  permissions: string[];
  userCount: number;
}

export interface Permission {
  id: string;
  name: string;
  endpoint: string;
  method: string;
  description: string;
}

export const users: User[] = [
  { id: 'u1', sn: 1, fullName: 'Uchem Okafor', email: 'uchem@abinbev.com', role: 'Super Admin', company: 'AB InBev', country: 'Nigeria', lastLogin: '19/06/2025 09:00', status: 'Active' },
  { id: 'u2', sn: 2, fullName: 'Sarah Mensah', email: 'sarah.mensah@abinbev.com', role: 'Admin', company: 'AB InBev', country: 'Ghana', lastLogin: '18/06/2025 14:32', status: 'Active' },
  { id: 'u3', sn: 3, fullName: 'James Kamau', email: 'james.k@abinbev.com', role: 'BLM', company: 'AB InBev', country: 'Kenya', lastLogin: '17/06/2025 11:00', status: 'Active' },
  { id: 'u4', sn: 4, fullName: 'Adeola Fashola', email: 'afashola@abinbev.com', role: 'Finance', company: 'AB InBev', country: 'Nigeria', lastLogin: '15/06/2025 08:45', status: 'Active' },
  { id: 'u5', sn: 5, fullName: 'Sipho Dlamini', email: 'sipho.d@abinbev.com', role: 'Control Owner', company: 'AB InBev', country: 'South Africa', lastLogin: '10/06/2025 16:10', status: 'Inactive' },
  { id: 'u6', sn: 6, fullName: 'Fatou Diallo', email: 'fdiallo@abinbev.com', role: 'Viewer', company: 'AB InBev', country: 'Senegal', lastLogin: 'Never', status: 'Pending' },
  { id: 'u7', sn: 7, fullName: 'Chidi Eze', email: 'chidi.eze@brum.com', role: 'Viewer', company: 'Brum Limited', country: 'Nigeria', lastLogin: '18/06/2025 09:30', status: 'Active' },
  { id: 'u8', sn: 8, fullName: 'Amina Touré', email: 'atoure@premier.ng', role: 'Admin', company: 'Premier Logistics', country: 'Nigeria', lastLogin: '16/06/2025 13:00', status: 'Active' },
];

export const roles: Role[] = [
  { id: 'r1', name: 'Super Admin', description: 'Full system access across all modules', permissions: ['read:all', 'write:all', 'delete:all', 'manage:users', 'manage:roles'], userCount: 1 },
  { id: 'r2', name: 'Admin', description: 'Access to all modules except user management', permissions: ['read:all', 'write:assets', 'write:drivers', 'write:carriers'], userCount: 2 },
  { id: 'r3', name: 'BLM', description: 'Approves and manages truck/asset requests', permissions: ['read:assets', 'read:requests', 'approve:requests'], userCount: 1 },
  { id: 'r4', name: 'Finance', description: 'Approves financial aspects of requests', permissions: ['read:assets', 'read:requests', 'approve:finance'], userCount: 1 },
  { id: 'r5', name: 'Control Owner', description: 'Final approval authority on requests', permissions: ['read:all', 'approve:all'], userCount: 1 },
  { id: 'r6', name: 'Viewer', description: 'Read-only access to all modules', permissions: ['read:all'], userCount: 2 },
];

export const permissions: Permission[] = [
  { id: 'p1', name: 'read:all', endpoint: '/api/**', method: 'GET', description: 'Read access to all resources' },
  { id: 'p2', name: 'write:assets', endpoint: '/api/assets/**', method: 'POST/PUT', description: 'Create and update assets' },
  { id: 'p3', name: 'delete:all', endpoint: '/api/**', method: 'DELETE', description: 'Delete any resource' },
  { id: 'p4', name: 'approve:requests', endpoint: '/api/requests/approve', method: 'POST', description: 'Approve asset requests' },
  { id: 'p5', name: 'manage:users', endpoint: '/api/users/**', method: 'POST/PUT/DELETE', description: 'Full user management' },
  { id: 'p6', name: 'manage:roles', endpoint: '/api/roles/**', method: 'POST/PUT/DELETE', description: 'Full role management' },
  { id: 'p7', name: 'approve:finance', endpoint: '/api/requests/finance-approve', method: 'POST', description: 'Finance approval of requests' },
  { id: 'p8', name: 'write:drivers', endpoint: '/api/drivers/**', method: 'POST/PUT', description: 'Create and update drivers' },
  { id: 'p9', name: 'write:carriers', endpoint: '/api/carriers/**', method: 'POST/PUT', description: 'Create and update carriers' },
];
