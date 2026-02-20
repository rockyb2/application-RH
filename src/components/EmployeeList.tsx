import React, { useEffect, useState } from 'react';
import { 
  Search, 
  UserPlus, 
  Download, 
  Filter, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  FileText,
  ShieldCheck,
  CreditCard,
  TrendingUp,
  Clock
} from 'lucide-react';
import { Employee } from '../types';
import { motion } from 'motion/react';

interface EmployeeListProps {
  onAddEmployee: () => void;
  onSelectEmployee: (id: number) => void;
}

const EmployeeList: React.FC<EmployeeListProps> = ({ onAddEmployee, onSelectEmployee }) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data));
  }, []);

  const filteredEmployees = employees.filter(e => 
    `${e.first_name} ${e.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.matricule.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Annuaire des Collaborateurs</h2>
          <p className="text-slate-500 text-sm mt-1">Gérez les {employees.length} employés de votre effectif.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            <Download size={18} />
            Exporter la liste
          </button>
          <button 
            onClick={onAddEmployee}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-black hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
          >
            <UserPlus size={18} />
            Ajouter un collaborateur
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher par nom, poste ou matricule..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 text-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select className="bg-slate-50 border-none rounded-lg text-sm py-2 pl-3 pr-10 focus:ring-2 focus:ring-primary/20 text-slate-600 font-medium">
            <option>Tous les départements</option>
            <option>Ressources Humaines</option>
            <option>Finance</option>
            <option>Opérations IT</option>
          </select>
          <select className="bg-slate-50 border-none rounded-lg text-sm py-2 pl-3 pr-10 focus:ring-2 focus:ring-primary/20 text-slate-600 font-medium">
            <option>Contrat: Tous</option>
            <option>CDI</option>
            <option>CDD</option>
            <option>Stage</option>
          </select>
          <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest w-10">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary/30 border-slate-300" />
                </th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Collaborateur</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Poste & Département</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type Contrat</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date d'embauche</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Salaire de Base</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Statut</th>
                <th className="py-4 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((e, i) => (
                <motion.tr 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={e.id} 
                  className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                  onClick={() => onSelectEmployee(e.id)}
                >
                  <td className="py-4 px-6" onClick={(ev) => ev.stopPropagation()}>
                    <input type="checkbox" className="rounded text-primary focus:ring-primary/30 border-slate-300" />
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-slate-100 overflow-hidden border-2 border-white shadow-sm">
                        <img 
                          src={`https://picsum.photos/seed/${e.id}/100/100`} 
                          alt={e.first_name} 
                          className="size-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{e.first_name} {e.last_name}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">ID: {e.matricule}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-sm font-bold text-slate-700">{e.position}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-tighter">{e.department_name}</p>
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-2.5 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded-lg border border-blue-100 uppercase tracking-widest">
                      {e.contract_type}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm font-medium text-slate-600">{new Date(e.hire_date).toLocaleDateString('fr-FR')}</td>
                  <td className="py-4 px-6 text-right font-mono text-sm font-black text-slate-700">
                    {e.base_salary?.toLocaleString()} <span className="text-[10px] font-bold text-slate-400">FCFA</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex justify-center">
                      <span className={`inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        e.status === 'Actif' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${e.status === 'Actif' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                        {e.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-1 hover:bg-slate-100 rounded transition-colors text-slate-400 hover:text-primary">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Affichage de 1 à {filteredEmployees.length} sur {employees.length} collaborateurs</p>
          <div className="flex items-center gap-1">
            <button className="p-2 text-slate-400 hover:bg-white rounded-lg transition-all disabled:opacity-30" disabled>
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-1 px-2">
              <button className="size-8 rounded-lg bg-primary text-white text-xs font-black shadow-md shadow-primary/20">1</button>
              <button className="size-8 rounded-lg hover:bg-white text-xs font-bold text-slate-600">2</button>
              <button className="size-8 rounded-lg hover:bg-white text-xs font-bold text-slate-600">3</button>
            </div>
            <button className="p-2 text-slate-400 hover:bg-white rounded-lg transition-all">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between group hover:border-primary/30 transition-all">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contrats CDI</p>
            <h3 className="text-2xl font-black mt-1 text-slate-900">118</h3>
            <p className="text-[10px] text-emerald-500 font-black mt-2 flex items-center gap-1 uppercase tracking-tighter">
              <TrendingUp size={12} /> 83% de l'effectif
            </p>
          </div>
          <div className="size-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <FileText size={20} />
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between group hover:border-primary/30 transition-all">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Score Conformité</p>
            <h3 className="text-2xl font-black mt-1 text-slate-900">96.4%</h3>
            <p className="text-[10px] text-emerald-500 font-black mt-2 flex items-center gap-1 uppercase tracking-tighter">
              <ShieldCheck size={12} /> Prêt pour audit
            </p>
          </div>
          <div className="size-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <ShieldCheck size={20} />
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between group hover:border-primary/30 transition-all">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cycle de Paie</p>
            <h3 className="text-2xl font-black mt-1 text-slate-900">En cours</h3>
            <p className="text-[10px] text-slate-500 font-black mt-2 flex items-center gap-1 uppercase tracking-tighter">
              <Clock size={12} /> 8 jours avant clôture
            </p>
          </div>
          <div className="size-10 bg-slate-50 text-slate-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
            <CreditCard size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
