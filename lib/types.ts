export type ModuleCode =
  | 'CORE-DASH' | 'CORE-ORG' | 'CORE-USERS' | 'CORE-IAM'
  | 'CORE-DOCS' | 'CORE-NOTIFY' | 'FIN-ACC' | 'COM-SALES'
  | 'OPS-INV' | 'AI-CORE' | 'AUTO-CORE';

export interface OSModule {
  code: ModuleCode;
  name: string;
  description: string;
  version: string;
  icon: string; // lucide name
  color: string;
  category: 'Foundation' | 'Operations' | 'Finance' | 'Intelligence';
  installed: boolean;
  permissions: string[];
}

export interface OSWindow {
  id: string;
  moduleCode: ModuleCode;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minimized: boolean;
  maximized: boolean;
  z: number;
}

export interface AppNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface Org {
  id: string;
  name: string;
  slug: string;
  currency: string;
  timezone: string;
  plan: string;
  role: string;
}
