import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CalendarClock, 
  CreditCard, 
  FolderSearch, 
  Settings, 
  LogOut,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'employees', label: 'Collaborateurs', icon: Users },
    { id: 'absences', label: 'Absences & Présences', icon: CalendarClock },
    { id: 'payroll', label: 'Paie & Salaires', icon: CreditCard },
    { id: 'documents', label: 'Documents', icon: FolderSearch },
  ];

  const adminItems = [
    { id: 'departments', label: 'Départements', icon: Building2 },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ];

  return (
    <aside className="w-64 flex flex-col border-r border-slate-200 bg-white shrink-0 h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 rounded-lg bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <ShieldCheck size={24} />
        </div>
        <div>
          <h1 className="text-lg font-bold leading-tight text-slate-900">IvoirRH</h1>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">ERP Management</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 px-3 mb-2">Menu Principal</p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              activeTab === item.id 
                ? 'bg-primary/10 text-primary font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-primary' : 'text-slate-400'} />
            <span className="text-sm">{item.label}</span>
            {activeTab === item.id && (
              <motion.div 
                layoutId="active-pill"
                className="ml-auto w-1 h-5 bg-primary rounded-full"
              />
            )}
          </button>
        ))}

        <div className="pt-8 pb-2 px-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Administration</p>
        </div>
        {adminItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
              activeTab === item.id 
                ? 'bg-primary/10 text-primary font-bold' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-primary' : 'text-slate-400'} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-primary/5 rounded-xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <ShieldCheck size={16} />
            </div>
            <span className="text-[11px] font-bold text-slate-700">Support RH</span>
          </div>
          <button className="w-full text-[10px] bg-white border border-slate-200 py-2 rounded-lg font-bold shadow-sm hover:shadow-md transition-all uppercase tracking-wider">
            Contacter le support
          </button>
        </div>
        <button className="flex w-full items-center gap-3 px-3 py-2 text-slate-500 hover:text-red-600 transition-colors">
          <LogOut size={20} />
          <span className="text-sm font-medium">Se déconnecter</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
