import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import EmployeeProfile from './components/EmployeeProfile';
import AbsenceList from './components/AbsenceList';
import PayrollOverview from './components/PayrollOverview';
import AddEmployeeModal from './components/AddEmployeeModal';
import { motion, AnimatePresence } from 'motion/react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const renderContent = () => {
    if (selectedEmployeeId) {
      return (
        <EmployeeProfile 
          employeeId={selectedEmployeeId} 
          onBack={() => setSelectedEmployeeId(null)} 
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'employees':
        return (
          <EmployeeList 
            onAddEmployee={() => setIsAddModalOpen(true)} 
            onSelectEmployee={(id) => setSelectedEmployeeId(id)}
          />
        );
      case 'absences':
        return <AbsenceList />;
      case 'payroll':
        return <PayrollOverview />;
      case 'documents':
        return (
          <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-slate-400">
            <div className="size-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <svg className="size-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Gestion Documentaire</h3>
            <p className="text-sm">Le module de gestion centralisée des documents arrive bientôt.</p>
          </div>
        );
      case 'departments':
        return (
          <div className="p-8">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Départements & Structure</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'Ressources Humaines', code: 'RH-01', manager: 'Moussa Traoré', count: 12 },
                { name: 'Finance & Comptabilité', code: 'FIN-02', manager: 'Awa Koné', count: 8 },
                { name: 'Opérations IT', code: 'IT-03', manager: 'Koffi Yao', count: 24 },
              ].map(dept => (
                <div key={dept.code} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-primary/30 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="size-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center font-black text-xs">
                      {dept.code}
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{dept.count} Employés</span>
                  </div>
                  <h4 className="text-lg font-black text-slate-900 mb-1">{dept.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">Responsable: <span className="font-bold text-slate-700">{dept.manager}</span></p>
                  <button className="w-full mt-6 py-2 text-[10px] font-black text-primary uppercase tracking-widest border border-primary/10 rounded-lg hover:bg-primary/5 transition-all">
                    Voir les détails
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="p-8 max-w-4xl">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Paramètres du Système</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Configuration de la Paie (Côte d'Ivoire)</h4>
                </div>
                <div className="p-6 space-y-4">
                  {[
                    { label: 'Taux CNPS Salarial', value: '6.30%' },
                    { label: 'Taux CNPS Patronal', value: '7.70%' },
                    { label: 'Taux ITS (Impôt sur le Traitement des Salaires)', value: '1.50%' },
                    { label: 'Taux CN (Contribution Nationale)', value: '1.00%' },
                    { label: 'Taux FDFP', value: '1.20%' },
                  ].map(setting => (
                    <div key={setting.label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <span className="text-sm font-medium text-slate-600">{setting.label}</span>
                      <input 
                        type="text" 
                        defaultValue={setting.value} 
                        className="w-24 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-right text-sm font-black text-slate-900 outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                  <button className="px-6 py-2.5 bg-primary text-white text-xs font-black rounded-xl uppercase tracking-widest shadow-lg shadow-primary/20">
                    Enregistrer les modifications
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const getHeaderTitle = () => {
    if (selectedEmployeeId) return "Profil Collaborateur";
    switch (activeTab) {
      case 'dashboard': return "Tableau de Bord";
      case 'employees': return "Gestion des Collaborateurs";
      case 'absences': return "Absences & Présences";
      case 'payroll': return "Paie & Salaires";
      case 'documents': return "Documents";
      case 'departments': return "Structure Organisationnelle";
      case 'settings': return "Paramètres";
      default: return "IvoirRH ERP";
    }
  };

  return (
    <div className="flex min-h-screen bg-background-light">
      <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
        setActiveTab(tab);
        setSelectedEmployeeId(null);
      }} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header title={getHeaderTitle()} subtitle={activeTab === 'dashboard' ? "Bienvenue, Admin HR" : undefined} />
        
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (selectedEmployeeId || '')}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <AddEmployeeModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={() => {
          // Refresh logic would go here
          setActiveTab('employees');
        }}
      />
    </div>
  );
};

export default App;
