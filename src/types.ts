export interface Department {
  id: number;
  name: string;
  code: string;
  manager: string;
}

export interface Position {
  id: number;
  title: string;
}

export interface Employee {
  id: number;
  matricule: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  birth_date: string;
  gender: string;
  nationality: string;
  cni_number: string;
  cnps_number: string;
  marital_status: string;
  children_count: number;
  address: string;
  department_id: number;
  department_name?: string;
  position: string;
  hire_date: string;
  contract_type: string;
  work_site: string;
  base_salary: number;
  transport_allowance: number;
  bank_rib: string;
  is_cnps_subject: boolean;
  status: 'Actif' | 'Suspendu' | 'En congé';
}

export interface Absence {
  id: number;
  employee_id: number;
  first_name?: string;
  last_name?: string;
  department_name?: string;
  type: 'Congés' | 'Maladie' | 'Retard' | 'Absence injustifiée';
  start_date: string;
  end_date: string;
  reason: string;
  status: 'Approuvé' | 'En attente' | 'Rejeté';
  duration_days: number;
}

export interface PayrollConfig {
  id: number;
  key: string;
  value: number;
}

export interface Stats {
  totalEmployees: number;
  activeStaff: number;
  monthlyAbsences: number;
  monthlyPayroll: number;
}
