import React, { useState } from 'react';
import { 
  X, 
  User, 
  Briefcase, 
  CreditCard, 
  FileText, 
  ChevronRight, 
  ChevronLeft,
  Check,
  Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AddEmployeeModal: React.FC<AddEmployeeModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    birth_date: '',
    gender: 'Masculin',
    department_id: 1,
    position: '',
    hire_date: '',
    contract_type: 'CDI',
    base_salary: 0,
  });

  const steps = [
    { id: 1, label: 'Informations Personnelles', icon: User },
    { id: 2, label: 'Informations Professionnelles', icon: Briefcase },
    { id: 3, label: 'Contrat & Salaire', icon: CreditCard },
    { id: 4, label: 'Documents', icon: FileText },
  ];

  const handleSubmit = async () => {
    const res = await fetch('/api/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (res.ok) {
      onSuccess();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Nouveau Collaborateur</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Étape {step} sur 4</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Stepper Sidebar */}
          <div className="w-64 bg-slate-50 border-r border-slate-100 p-6 space-y-4 hidden md:block">
            {steps.map((s) => (
              <div key={s.id} className="flex items-center gap-3">
                <div className={`size-8 rounded-lg flex items-center justify-center transition-all ${
                  step === s.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110' 
                    : step > s.id 
                      ? 'bg-emerald-100 text-emerald-600' 
                      : 'bg-white text-slate-400 border border-slate-200'
                }`}>
                  {step > s.id ? <Check size={16} /> : <s.icon size={16} />}
                </div>
                <span className={`text-xs font-bold uppercase tracking-tighter ${
                  step === s.id ? 'text-primary' : step > s.id ? 'text-emerald-600' : 'text-slate-400'
                }`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Form Content */}
          <div className="flex-1 p-8 overflow-y-auto scrollbar-hide">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prénom(s)</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        placeholder="Ex: Marc Koffi"
                        value={formData.first_name}
                        onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nom</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        placeholder="Ex: Kouassi"
                        value={formData.last_name}
                        onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Professionnel</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        placeholder="m.kouassi@entreprise.ci"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Téléphone</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        placeholder="+225 07 00 00 00 00"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date de naissance</label>
                      <input 
                        type="date" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        value={formData.birth_date}
                        onChange={(e) => setFormData({...formData, birth_date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Genre</label>
                      <select 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        value={formData.gender}
                        onChange={(e) => setFormData({...formData, gender: e.target.value})}
                      >
                        <option>Masculin</option>
                        <option>Féminin</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Département</label>
                    <select 
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                      value={formData.department_id}
                      onChange={(e) => setFormData({...formData, department_id: parseInt(e.target.value)})}
                    >
                      <option value={1}>Ressources Humaines</option>
                      <option value={2}>Finance & Comptabilité</option>
                      <option value={3}>Opérations IT</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Intitulé du Poste</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                      placeholder="Ex: Analyste Financier Senior"
                      value={formData.position}
                      onChange={(e) => setFormData({...formData, position: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lieu de travail</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                      placeholder="Ex: Siège Abidjan, Plateau"
                    />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Type de Contrat</label>
                      <select 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        value={formData.contract_type}
                        onChange={(e) => setFormData({...formData, contract_type: e.target.value})}
                      >
                        <option>CDI</option>
                        <option>CDD</option>
                        <option>Stage</option>
                        <option>Consultant</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date d'embauche</label>
                      <input 
                        type="date" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-medium"
                        value={formData.hire_date}
                        onChange={(e) => setFormData({...formData, hire_date: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Salaire de Base (Mensuel)</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        className="w-full pl-4 pr-16 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 outline-none text-sm font-black"
                        placeholder="0"
                        value={formData.base_salary}
                        onChange={(e) => setFormData({...formData, base_salary: parseFloat(e.target.value)})}
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 uppercase">FCFA</span>
                    </div>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2">Estimation des cotisations</p>
                    <div className="flex justify-between text-xs font-bold text-slate-600">
                      <span>CNPS (Salarial 6.3%)</span>
                      <span>{(formData.base_salary * 0.063).toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div 
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {['Pièce d\'identité', 'Contrat signé', 'RIB Bancaire', 'Diplômes'].map(doc => (
                      <div key={doc} className="p-4 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer group">
                        <Upload size={24} className="text-slate-300 group-hover:text-primary transition-colors" />
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{doc}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                    <p className="text-[10px] font-black text-amber-700 uppercase tracking-widest mb-1">Note de conformité</p>
                    <p className="text-xs text-amber-900 font-medium leading-relaxed">
                      L'ajout des documents est optionnel lors de la création mais requis pour la validation finale du dossier RH.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 flex justify-between items-center bg-slate-50/50">
          <button 
            onClick={() => setStep(s => Math.max(1, s - 1))}
            disabled={step === 1}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-200 rounded-xl transition-all disabled:opacity-30"
          >
            <ChevronLeft size={18} />
            Précédent
          </button>
          
          {step < 4 ? (
            <button 
              onClick={() => setStep(s => Math.min(4, s + 1))}
              className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-sm font-black rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-primary/20"
            >
              Suivant
              <ChevronRight size={18} />
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              className="flex items-center gap-2 px-8 py-2.5 bg-emerald-600 text-white text-sm font-black rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
            >
              Finaliser l'inscription
              <Check size={18} />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default AddEmployeeModal;
