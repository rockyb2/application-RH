import React, { useEffect, useState } from 'react';
import { 
  Plus, 
  Search, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock,
  Filter,
  MoreVertical,
  Download,
  ChevronRight
} from 'lucide-react';
import { Absence } from '../types';
import { motion } from 'motion/react';

const AbsenceList: React.FC = () => {
  const [absences, setAbsences] = useState<Absence[]>([]);

  useEffect(() => {
    fetch('/api/absences')
      .then(res => res.json())
      .then(data => setAbsences(data));
  }, []);

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Gestion des Absences</h2>
          <p className="text-slate-500 text-sm mt-1">Suivez les congés, maladies et retards de vos collaborateurs.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            <Download size={18} />
            Exporter
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-black hover:bg-blue-700 transition-all shadow-lg shadow-primary/20">
            <Plus size={18} />
            Nouvelle demande
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><CheckCircle2 size={20} /></div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Congés Approuvés</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900">24 <span className="text-sm font-bold text-slate-400">Collaborateurs</span></h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Clock size={20} /></div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">En Attente</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900">12 <span className="text-sm font-bold text-slate-400">Demandes</span></h3>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-50 text-red-600 rounded-lg"><XCircle size={20} /></div>
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Absences Injustifiées</span>
          </div>
          <h3 className="text-2xl font-black text-slate-900">03 <span className="text-sm font-bold text-slate-400">Cas ce mois</span></h3>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher une absence..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex items-center gap-3">
            <select className="bg-slate-50 border-none rounded-lg text-sm py-2 pl-3 pr-10 focus:ring-2 focus:ring-primary/20 text-slate-600 font-medium">
              <option>Tous les types</option>
              <option>Congés Payés</option>
              <option>Maladie</option>
              <option>Maternité</option>
            </select>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Filter size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Collaborateur</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type d'absence</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Période</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Durée</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Statut</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {absences.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <Calendar size={48} strokeWidth={1} />
                      <p className="text-sm font-medium">Aucune absence enregistrée pour le moment.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                absences.map((a, i) => (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    key={a.id} 
                    className="hover:bg-slate-50 transition-colors group"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="size-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs uppercase">
                          {a.first_name?.[0]}{a.last_name?.[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{a.first_name} {a.last_name}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">{a.department_name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 text-[10px] font-black rounded-lg uppercase tracking-widest ${
                        a.type === 'Congés' ? 'bg-blue-50 text-blue-600' : 
                        a.type === 'Maladie' ? 'bg-orange-50 text-orange-600' : 
                        'bg-red-50 text-red-600'
                      }`}>
                        {a.type}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                        <span>{new Date(a.start_date).toLocaleDateString('fr-FR')}</span>
                        <ChevronRight size={12} className="text-slate-300" />
                        <span>{new Date(a.end_date).toLocaleDateString('fr-FR')}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center text-sm font-black text-slate-700">
                      {a.duration_days} Jours
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex justify-center">
                        <span className={`inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          a.status === 'Approuvé' ? 'bg-emerald-100 text-emerald-700' : 
                          a.status === 'En attente' ? 'bg-amber-100 text-amber-700' : 
                          'bg-red-100 text-red-700'
                        }`}>
                          {a.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="p-1 hover:bg-slate-100 rounded transition-colors text-slate-400">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AbsenceList;
