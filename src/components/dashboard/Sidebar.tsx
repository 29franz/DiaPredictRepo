import { cn } from '@/lib/utils';
import { 
  Activity, 
  FileSpreadsheet, 
  History, 
  BarChart3, 
  Settings,
  AlertTriangle,
  Stethoscope
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: 'predict', label: 'Single Prediction', icon: Stethoscope },
  { id: 'batch', label: 'Batch Upload', icon: FileSpreadsheet },
  { id: 'history', label: 'Prediction History', icon: History },
  { id: 'alerts', label: 'High-Risk Alerts', icon: AlertTriangle },
  { id: 'metrics', label: 'Model Metrics', icon: Activity },
];

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-card">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-clinical">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">DiaPredict</h1>
            <p className="text-xs text-muted-foreground">ML Prediction Dashboard</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {item.id === 'alerts' && (
                  <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-risk-high text-[10px] font-bold text-primary-foreground">
                    3
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-border p-4">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground">
            <Settings className="h-4 w-4" />
            Settings
          </button>
          <div className="mt-4 rounded-lg bg-accent/50 p-3">
            <p className="text-xs text-muted-foreground">Model Version</p>
            <p className="font-mono text-sm font-medium text-foreground">v1.2.0 - LR</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
