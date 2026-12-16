import { ModuleCode } from '@/lib/types';
import { DashboardModule } from './Dashboard';
import { OrganisationModule } from './Organisation';
import { UsersModule } from './Users';
import { DocumentsModule } from './Documents';
import { PlaceholderModule } from './Placeholder';

export function renderModule(code: ModuleCode) {
  switch (code) {
    case 'CORE-DASH': return <DashboardModule />;
    case 'CORE-ORG': return <OrganisationModule />;
    case 'CORE-USERS': return <UsersModule />;
    case 'CORE-DOCS': return <DocumentsModule />;
    default: return <PlaceholderModule code={code} />;
  }
}
