import React, { useState } from 'react';
import { 
  CreditCard, 
  Download, 
  ChevronRight, 
  Printer, 
  FileText, 
  ShieldCheck,
  TrendingUp,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';

const PayrollOverview: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState('Juin 2023');

  const stats = [
    { label: 'Masse Salariale Brute', value: '45,200,000', trend: '+2.4%', icon: CreditCard, color: 'text-primary' },
    { label: 'Cotisations CNPS Total', value: '6,328,000', trend: '+1.8%', icon: ShieldCheck, color: 'text-emerald-600' },
    { label: 'Impôts ITS / CN / IS', value: '3,164,000', trend: '+0.5%', icon: FileText, color: 'text-orange-600' },
    { label: 'Salaires Nets à Payer', value: '35,708,000', trend: '+2.1%', icon: TrendingUp, color: 'text-blue-600' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Gestion de la Paie</h2>
          <p className="text-slate-500 text-sm mt-1">Gérez les cycles de paie, les bulletins et les déclarations sociales.</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            className="bg-white border border-slate-200 rounded-lg text-sm py-2 pl-3 pr-10 font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-primary/20"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option>Juin 2023</option>
            <option>Mai 2023</option>
            <option>Avril 2023</option>
          </select>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-black hover:bg-blue-700 transition-all shadow-lg shadow-primary/20">
            Générer la paie
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label} 
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 bg-slate-50 ${stat.color} rounded-lg`}>
                <stat.icon size={22} />
              </div>
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{stat.trend}</span>
            </div>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-xl font-black mt-1 text-slate-900">{stat.value} <span className="text-xs font-bold text-slate-400">FCFA</span></h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs">Liste des Bulletins - {selectedMonth}</h4>
              <div className="flex gap-2">
                <button className="p-2 text-slate-400 hover:text-primary transition-colors"><Printer size={18} /></button>
                <button className="p-2 text-slate-400 hover:text-primary transition-colors"><Download size={18} /></button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Employé</th>
                    <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Brut</th>
                    <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Cotisations</th>
                    <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Net à Payer</th>
                    <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Statut</th>
                    <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { name: 'Marc Koffi Kouassi', brut: 850000, cotis: 124500, net: 725500, status: 'Payé' },
                    { name: 'Awa Koné', brut: 650000, cotis: 98200, net: 551800, status: 'Payé' },
                    { name: 'Bakary Traoré', brut: 450000, cotis: 62400, net: 387600, status: 'En attente' },
                  ].map((p, i) => (
                    <tr key={p.name} className="hover:bg-slate-50 transition-colors group cursor-pointer">
                      <td className="py-4 px-6">
                        <p className="text-sm font-bold text-slate-900">{p.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold">Matricule: EMP-2023-0{i+1}</p>
                      </td>
                      <td className="py-4 px-6 text-right font-mono text-sm font-bold text-slate-600">{p.brut.toLocaleString()}</td>
                      <td className="py-4 px-6 text-right font-mono text-sm font-bold text-red-500">-{p.cotis.toLocaleString()}</td>
                      <td className="py-4 px-6 text-right font-mono text-sm font-black text-slate-900">{p.net.toLocaleString()}</td>
                      <td className="py-4 px-6">
                        <div className="flex justify-center">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                            p.status === 'Payé' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {p.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button className="text-primary hover:underline text-[10px] font-black uppercase tracking-widest">Voir Bulletin</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 text-white rounded-xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <CreditCard size={120} />
            </div>
            <div className="relative z-10">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Prochaine Échéance</p>
              <h4 className="text-xl font-black mb-2">Clôture de la Paie</h4>
              <p className="text-sm text-slate-400 mb-6 font-medium">Le cycle de Juillet 2023 se termine dans 8 jours.</p>
              
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-400">Progression</span>
                  <span>75%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>

              <button className="w-full mt-8 py-3 bg-white text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                Lancer les vérifications
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs mb-6">Tâches de Conformité</h4>
            <div className="space-y-4">
              {[
                { task: 'Déclaration DISA Annuelle', status: 'En retard', color: 'text-red-500', icon: Clock },
                { task: 'Paiement CNPS Mensuel', status: 'Terminé', color: 'text-emerald-500', icon: CheckCircle2 },
                { task: 'Audit des Primes Transport', status: 'En cours', color: 'text-amber-500', icon: Clock },
              ].map(t => (
                <div key={t.task} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-slate-50 ${t.color}`}>
                      <t.icon size={16} />
                    </div>
                    <span className="text-xs font-bold text-slate-700">{t.task}</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollOverview;
