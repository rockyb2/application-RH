import React, { useEffect, useState } from 'react';
import { 
  Users, 
  UserCheck, 
  CalendarOff, 
  Wallet, 
  TrendingUp, 
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Stats } from '../types';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  if (!stats) return <div className="p-8">Chargement...</div>;

  const kpis = [
    { label: 'Total Employés', value: stats.totalEmployees, trend: '+2%', icon: Users, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Effectif Actif', value: stats.activeStaff, trend: '+1%', icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Absences du mois', value: stats.monthlyAbsences, trend: '-5%', icon: CalendarOff, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Masse Salariale', value: `${(stats.monthlyPayroll / 1000000).toFixed(1)}M`, trend: '+3.2%', icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  return (
    <div className="p-8 space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={kpi.label} 
            className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2.5 ${kpi.bg} ${kpi.color} rounded-lg`}>
                <kpi.icon size={22} />
              </div>
              <span className={`text-xs font-bold flex items-center gap-1 ${kpi.trend.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                {kpi.trend.startsWith('+') ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {kpi.trend}
              </span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{kpi.label}</p>
            <h3 className="text-2xl font-black mt-1 text-slate-900">{kpi.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Payroll Evolution Chart Mockup */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h4 className="font-bold text-lg text-slate-900">Évolution de la Paie</h4>
              <p className="text-sm text-slate-500">Tendance des dépenses sur les 6 derniers mois</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs font-bold bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors">Export PDF</button>
              <button className="px-3 py-1.5 text-xs font-bold bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">Rapport Complet</button>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col">
            <div className="relative h-64 w-full mt-auto">
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 240">
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#136dec', stopOpacity: 0.15 }} />
                    <stop offset="100%" style={{ stopColor: '#136dec', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>
                <path d="M0,200 Q100,180 200,160 T400,120 T600,140 T800,80 T1000,40 L1000,240 L0,240 Z" fill="url(#grad)" />
                <path d="M0,200 Q100,180 200,160 T400,120 T600,140 T800,80 T1000,40" fill="none" stroke="#136dec" strokeWidth="4" strokeLinecap="round" />
                {[200, 140, 80].map(y => (
                  <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#f1f5f9" strokeWidth="1" strokeDasharray="8" />
                ))}
              </svg>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-4 px-2 uppercase tracking-widest">
              <span>Janvier</span>
              <span>Février</span>
              <span>Mars</span>
              <span>Avril</span>
              <span>Mai</span>
              <span>Juin</span>
            </div>
          </div>
        </div>

        {/* Expiring Contracts */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h4 className="font-bold text-slate-900">Contrats à échéance</h4>
          </div>
          <div className="p-4 space-y-4 flex-1">
            {[
              { name: 'Bakary Traoré', type: 'CDD - Fin d\'essai', days: 3, color: 'bg-red-100 text-red-600' },
              { name: 'Awa Diop', type: 'Contrat Temporaire', days: 12, color: 'bg-orange-100 text-orange-600' },
              { name: 'Koffi Konan', type: 'Consultant Externe', days: 28, color: 'bg-slate-100 text-slate-600' },
            ].map(item => (
              <div key={item.name} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs uppercase">
                    {item.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tight">{item.type}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 ${item.color} text-[10px] font-black rounded-lg uppercase tracking-tighter`}>
                  {item.days} Jours
                </span>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-50">
            <button className="w-full py-2.5 text-xs font-bold text-primary hover:bg-primary/5 rounded-lg transition-all uppercase tracking-widest">
              Voir tous les contrats
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Validations */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h4 className="font-bold text-slate-900">Validations en attente</h4>
            <span className="bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">4 Nouveaux</span>
          </div>
          <div className="divide-y divide-slate-50">
            {[
              { name: 'Moussa Sangaré', detail: 'Congés Payés (4 jours) • 12 Juil - 16 Juil', img: 'https://picsum.photos/seed/moussa/100/100' },
              { name: 'Fatou Camara', detail: 'Maternité • Début le 01 Août', img: 'https://picsum.photos/seed/fatou/100/100' },
            ].map(req => (
              <div key={req.name} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <img className="size-10 rounded-xl object-cover" src={req.img} alt={req.name} referrerPolicy="no-referrer" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">{req.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{req.detail}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"><CheckCircle2 size={20} /></button>
                  <button className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><AlertCircle size={20} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Checklist */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h4 className="font-bold text-slate-900">Conformité & Obligations</h4>
          </div>
          <div className="p-6 space-y-4 flex-1">
            <div className="flex items-center gap-4 bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <div className="bg-emerald-500 text-white rounded-full p-1"><CheckCircle2 size={16} /></div>
              <div className="flex-1">
                <p className="text-sm font-bold text-emerald-900">Déclarations CNPS (T2)</p>
                <p className="text-[11px] text-emerald-700 font-medium">Complété le 15 Juin 2023</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-orange-50 p-4 rounded-xl border border-orange-100">
              <div className="bg-orange-500 text-white rounded-full p-1"><Clock size={16} /></div>
              <div className="flex-1">
                <p className="text-sm font-bold text-orange-900">Rapport Annuel DISA</p>
                <p className="text-[11px] text-orange-700 font-medium">Version brouillon - Nécessite revue finale</p>
              </div>
              <button className="text-xs font-black text-primary uppercase tracking-widest">Revoir</button>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 opacity-60">
              <div className="bg-slate-300 text-white rounded-full p-1"><Clock size={16} /></div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-900">Audit Fiscal ITS</p>
                <p className="text-[11px] text-slate-500 font-medium">Prévu pour Septembre</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
