import { AppNotification, Org, OSModule } from './types';

export const MOCK_ORGS: Org[] = [
  { id: '1', name: 'Blantyre Trading Co.', slug: 'blantyre-trading', currency: 'MWK', timezone: 'Africa/Blantyre', plan: 'Business', role: 'Owner' },
  { id: '2', name: 'Nyasa Logistics', slug: 'nyasa-logistics', currency: 'MWK', timezone: 'Africa/Blantyre', plan: 'Starter', role: 'Admin' },
  { id: '3', name: 'Zomba Agri Supplies', slug: 'zomba-agri', currency: 'MWK', timezone: 'Africa/Blantyre', plan: 'Business', role: 'Member' },
];

export const MOCK_MODULES: OSModule[] = [
  { code: 'CORE-DASH', name: 'Dashboard', description: 'Business overview & KPIs', version: '1.0.0', icon: 'LayoutDashboard', color: '#6366f1', category: 'Foundation', installed: true, permissions: ['dashboard.read'] },
  { code: 'CORE-ORG', name: 'Organisation', description: 'Company profile & branches', version: '1.0.0', icon: 'Building2', color: '#0ea5e9', category: 'Foundation', installed: true, permissions: ['organisation.read', 'organisation.update'] },
  { code: 'CORE-USERS', name: 'Users', description: 'Team & memberships', version: '1.0.0', icon: 'Users', color: '#10b981', category: 'Foundation', installed: true, permissions: ['users.read', 'users.invite'] },
  { code: 'CORE-IAM', name: 'Roles & Permissions', description: 'Access control', version: '1.0.0', icon: 'ShieldCheck', color: '#f59e0b', category: 'Foundation', installed: true, permissions: ['iam.read'] },
  { code: 'CORE-DOCS', name: 'Documents', description: 'File storage & metadata', version: '1.0.0', icon: 'FileText', color: '#8b5cf6', category: 'Foundation', installed: true, permissions: ['documents.read'] },
  { code: 'CORE-NOTIFY', name: 'Notifications', description: 'Alerts & updates', version: '1.0.0', icon: 'Bell', color: '#ec4899', category: 'Foundation', installed: true, permissions: ['notify.read'] },
  { code: 'FIN-ACC', name: 'Accounting', description: 'Journals & ledger', version: '1.0.0', icon: 'BookOpen', color: '#14b8a6', category: 'Finance', installed: false, permissions: ['accounting.read'] },
  { code: 'COM-SALES', name: 'Sales', description: 'Orders & invoices', version: '1.0.0', icon: 'ShoppingCart', color: '#ef4444', category: 'Operations', installed: false, permissions: ['sales.read'] },
  { code: 'OPS-INV', name: 'Inventory', description: 'Stock & movements', version: '1.0.0', icon: 'Package', color: '#f97316', category: 'Operations', installed: false, permissions: ['inventory.read'] },
  { code: 'AI-CORE', name: 'AI Intelligence', description: 'Assistant & insights', version: '1.0.0', icon: 'Sparkles', color: '#a855f7', category: 'Intelligence', installed: false, permissions: ['ai.use'] },
  { code: 'AUTO-CORE', name: 'Automation', description: 'Workflows & rules', version: '1.0.0', icon: 'Workflow', color: '#06b6d4', category: 'Intelligence', installed: false, permissions: ['automation.read'] },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: 'n1', type: 'info', title: 'Welcome to Business OS', message: 'Your workspace is ready. Explore the launcher to install modules.', time: '2m ago', read: false },
  { id: 'n2', type: 'success', title: 'Sync complete', message: 'All offline operations synchronised successfully.', time: '1h ago', read: false },
  { id: 'n3', type: 'warning', title: 'Low storage', message: 'Object storage is at 82% capacity.', time: '3h ago', read: true },
];
