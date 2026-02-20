import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Briefcase, 
  ShieldCheck, 
  CreditCard, 
  Download,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Edit3
} from 'lucide-react';
import { Employee } from '../types';
import { motion } from 'motion/react';

interface EmployeeProfileProps {
  employeeId: number;
  onBack: () => void;
}

const EmployeeProfile: React.FC<EmployeeProfileProps> = ({ employeeId, onBack }) => {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetch(`/api/employees/${employeeId}`)
      .then(res => res.json())
      .then(data => setEmployee(data));
  }, [employeeId]);

  if (!employee) return <div className="p-8">Chargement du profil...</div>;

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble' },
    { id: 'professional', label: 'Professionnel' },
    { id: 'payroll', label: 'Paie & Avantages' },
    { id: 'absences', label: 'Absences' },
    { id: 'documents', label: 'Documents' },
  ];

  return (
    <div className="p-8 space-y-6">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-bold text-sm uppercase tracking-widest"
      >
        <ArrowLeft size={18} />
        Retour à la liste
      </button>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary to-blue-400"></div>
        <div className="px-8 pb-8">
          <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-12">
            <div className="size-32 rounded-2xl bg-white p-1 shadow-xl">
              <img 
                src={`https://picsum.photos/seed/${employee.id}/200/200`} 
                alt={employee.first_name} 
                className="size-full object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 pb-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">{employee.first_name} {employee.last_name}</h2>
                  <p className="text-slate-500 font-bold flex items-center gap-2 mt-1">
                    <Briefcase size={16} className="text-primary" />
                    {employee.position} • {employee.department_name}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-200 transition-all">
                    <Edit3 size={18} />
                    Modifier
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-black hover:bg-blue-700 transition-all shadow-lg shadow-primary/20">
                    Actions RH
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex border-b border-slate-100">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-xs font-black uppercase tracking-widest transition-all relative ${
                  activeTab === tab.id ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="profile-tab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
                )}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <section>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Informations de Contact</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="p-2 bg-white rounded-lg text-primary shadow-sm"><Mail size={18} /></div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Email</p>
                          <p className="text-sm font-bold text-slate-900">{employee.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="p-2 bg-white rounded-lg text-primary shadow-sm"><Phone size={18} /></div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Téléphone</p>
                          <p className="text-sm font-bold text-slate-900">{employee.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100 md:col-span-2">
                        <div className="p-2 bg-white rounded-lg text-primary shadow-sm"><MapPin size={18} /></div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Adresse</p>
                          <p className="text-sm font-bold text-slate-900">Abidjan, Cocody Angré 7ème Tranche</p>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Détails Personnels</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Date de Naissance</p>
                        <p className="text-sm font-bold text-slate-900">{new Date(employee.birth_date).toLocaleDateString('fr-FR')}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Nationalité</p>
                        <p className="text-sm font-bold text-slate-900">Ivoirienne</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Sexe</p>
                        <p className="text-sm font-bold text-slate-900">{employee.gender}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Matricule</p>
                        <p className="text-sm font-black text-primary">{employee.matricule}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Statut Matrimonial</p>
                        <p className="text-sm font-bold text-slate-900">Marié(e)</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Enfants à charge</p>
                        <p className="text-sm font-bold text-slate-900">2</p>
                      </div>
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Statut Administratif</h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">Statut</span>
                        <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-lg uppercase tracking-widest">Actif</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">Contrat</span>
                        <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-black rounded-lg uppercase tracking-widest">{employee.contract_type}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">Ancienneté</span>
                        <span className="text-xs font-black text-slate-900">2 ans, 4 mois</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-200">
                      <div className="flex items-center gap-3 text-emerald-600">
                        <ShieldCheck size={20} />
                        <span className="text-xs font-black uppercase tracking-widest">Dossier Conforme</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Compte Bancaire</h4>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-2 bg-slate-50 rounded-lg text-slate-400"><CreditCard size={20} /></div>
                      <div>
                        <p className="text-xs font-black text-slate-900">NSIA BANQUE CI</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">RIB: CI012 01001 000123456789 22</p>
                      </div>
                    </div>
                    <button className="w-full py-2 text-[10px] font-black text-primary uppercase tracking-widest border border-primary/20 rounded-lg hover:bg-primary/5 transition-all">
                      Modifier le RIB
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'professional' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Parcours dans l'entreprise</h4>
                    <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-slate-100">
                      <div className="relative pl-8">
                        <div className="absolute left-0 top-1.5 size-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">12 Janvier 2021</p>
                        <p className="text-sm font-bold text-slate-900">Embauche en tant que {employee.position}</p>
                        <p className="text-xs text-slate-500">Département: {employee.department_name}</p>
                      </div>
                      <div className="relative pl-8">
                        <div className="absolute left-0 top-1.5 size-4 rounded-full bg-slate-200 border-4 border-white shadow-sm"></div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">15 Juin 2022</p>
                        <p className="text-sm font-bold text-slate-900">Fin de période d'essai & Confirmation CDI</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Compétences & Formations</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Management', 'Analyse Financière', 'ERP Sage', 'Excel Expert', 'Anglais Business'].map(skill => (
                        <span key={skill} className="px-3 py-1.5 bg-slate-100 text-slate-600 text-[10px] font-black rounded-lg uppercase tracking-widest">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payroll' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Salaire de Base</p>
                    <h3 className="text-2xl font-black text-slate-900">{employee.base_salary?.toLocaleString()} <span className="text-xs font-bold text-slate-400">FCFA</span></h3>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Indemnité Transport</p>
                    <h3 className="text-2xl font-black text-slate-900">35,000 <span className="text-xs font-bold text-slate-400">FCFA</span></h3>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Cotisation CNPS (Mois)</p>
                    <h3 className="text-2xl font-black text-red-500">{(employee.base_salary * 0.063).toLocaleString()} <span className="text-xs font-bold text-slate-400">FCFA</span></h3>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Historique des Bulletins</h4>
                  </div>
                  <div className="divide-y divide-slate-50">
                    {[
                      { month: 'Juin 2023', net: 725500, status: 'Payé' },
                      { month: 'Mai 2023', net: 725500, status: 'Payé' },
                      { month: 'Avril 2023', net: 725500, status: 'Payé' },
                    ].map(pay => (
                      <div key={pay.month} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-slate-100 rounded-lg text-slate-400"><FileText size={18} /></div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">Bulletin de paie - {pay.month}</p>
                            <p className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">{pay.status}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <p className="text-sm font-black text-slate-900">{pay.net.toLocaleString()} FCFA</p>
                          <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-all"><Download size={18} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'absences' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Calendar size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Solde Congés</p>
                      <h3 className="text-xl font-black text-slate-900">14.5 Jours</h3>
                    </div>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><CheckCircle2 size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Congés Pris (Année)</p>
                      <h3 className="text-xl font-black text-slate-900">12 Jours</h3>
                    </div>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="p-3 bg-red-50 text-red-600 rounded-xl"><AlertCircle size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Absences Maladie</p>
                      <h3 className="text-xl font-black text-slate-900">02 Jours</h3>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dernières Absences</h4>
                  </div>
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="py-3 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                        <th className="py-3 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Période</th>
                        <th className="py-3 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Durée</th>
                        <th className="py-3 px-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {[
                        { type: 'Congés Payés', start: '12/06/2023', end: '16/06/2023', days: 4, status: 'Approuvé' },
                        { type: 'Maladie', start: '02/03/2023', end: '04/03/2023', days: 2, status: 'Approuvé' },
                      ].map(abs => (
                        <tr key={abs.start} className="hover:bg-slate-50 transition-colors">
                          <td className="py-4 px-6 text-sm font-bold text-slate-700">{abs.type}</td>
                          <td className="py-4 px-6 text-sm text-slate-500">{abs.start} - {abs.end}</td>
                          <td className="py-4 px-6 text-sm font-black text-slate-900">{abs.days} Jours</td>
                          <td className="py-4 px-6">
                            <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-black rounded-lg uppercase tracking-widest">
                              {abs.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Contrat de Travail CDI.pdf', size: '1.2 MB', date: '12/01/2021', type: 'Contrat' },
                  { name: 'CNI_Kouassi_Marc.jpg', size: '2.4 MB', date: '15/01/2021', type: 'Identité' },
                  { name: 'Diplome_Ingenieur.pdf', size: '3.1 MB', date: '12/01/2021', type: 'Diplôme' },
                  { name: 'RIB_Bancaire.pdf', size: '0.5 MB', date: '10/01/2021', type: 'Banque' },
                ].map(doc => (
                  <div key={doc.name} className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-primary/40 transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-slate-50 text-slate-400 group-hover:text-primary transition-colors rounded-xl">
                        <FileText size={24} />
                      </div>
                      <button className="p-2 text-slate-300 hover:text-slate-600"><Download size={18} /></button>
                    </div>
                    <p className="text-sm font-bold text-slate-900 truncate">{doc.name}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.type}</span>
                      <span className="text-[10px] font-bold text-slate-400">{doc.size}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;
