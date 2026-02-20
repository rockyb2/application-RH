import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("ivoirrh.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS departments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    code TEXT NOT NULL UNIQUE,
    manager TEXT
  );

  CREATE TABLE IF NOT EXISTS positions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL UNIQUE
  );

  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    matricule TEXT UNIQUE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    birth_date TEXT,
    gender TEXT,
    nationality TEXT DEFAULT 'Ivoirienne',
    cni_number TEXT,
    cnps_number TEXT,
    marital_status TEXT,
    children_count INTEGER DEFAULT 0,
    address TEXT,
    department_id INTEGER,
    position TEXT,
    hire_date TEXT,
    contract_type TEXT, -- CDI, CDD, Stage
    work_site TEXT,
    base_salary REAL,
    transport_allowance REAL,
    bank_rib TEXT,
    is_cnps_subject BOOLEAN DEFAULT 1,
    status TEXT DEFAULT 'Actif',
    FOREIGN KEY (department_id) REFERENCES departments(id)
  );

  CREATE TABLE IF NOT EXISTS absences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER,
    type TEXT, -- Congés, Maladie, Retard, Absence injustifiée
    start_date TEXT,
    end_date TEXT,
    reason TEXT,
    status TEXT DEFAULT 'En attente', -- Approuvé, En attente, Rejeté
    duration_days REAL,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
  );

  CREATE TABLE IF NOT EXISTS payroll_configs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key TEXT UNIQUE,
    value REAL
  );
`);

// Seed initial data if empty
const deptCount = db.prepare("SELECT COUNT(*) as count FROM departments").get() as { count: number };
if (deptCount.count === 0) {
  db.prepare("INSERT INTO departments (name, code, manager) VALUES (?, ?, ?)").run("Ressources Humaines", "RH-01", "Moussa Traoré");
  db.prepare("INSERT INTO departments (name, code, manager) VALUES (?, ?, ?)").run("Finance & Comptabilité", "FIN-02", "Awa Koné");
  db.prepare("INSERT INTO departments (name, code, manager) VALUES (?, ?, ?)").run("Opérations IT", "IT-03", "Koffi Yao");
  
  const positions = ["Ingénieur Logiciel Senior", "Comptable", "Responsable RH", "Chef de Projet", "Analyste Financier"];
  const insertPos = db.prepare("INSERT INTO positions (title) VALUES (?)");
  positions.forEach(p => insertPos.run(p));

  db.prepare(`
    INSERT INTO employees (matricule, first_name, last_name, email, phone, birth_date, gender, department_id, position, hire_date, contract_type, base_salary, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run("EMP-2024-001", "Marc", "Koffi Kouassi", "koffi.marc@gmail.com", "+225 07 00 00 00 00", "1988-05-15", "Masculin", 3, "Ingénieur Logiciel Senior", "2021-01-12", "CDI", 850000, "Actif");

  const configs = [
    { key: 'cnps_patronal', value: 7.70 },
    { key: 'cnps_salarial', value: 6.30 },
    { key: 'its_rate', value: 1.50 },
    { key: 'cn_rate', value: 1.00 },
    { key: 'fdfp_rate', value: 1.20 },
    { key: 'prestation_familiale', value: 5.75 }
  ];
  const insertConfig = db.prepare("INSERT INTO payroll_configs (key, value) VALUES (?, ?)");
  configs.forEach(c => insertConfig.run(c.key, c.value));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/stats", (req, res) => {
    const totalEmployees = db.prepare("SELECT COUNT(*) as count FROM employees").get() as any;
    const activeStaff = db.prepare("SELECT COUNT(*) as count FROM employees WHERE status = 'Actif'").get() as any;
    const monthlyAbsences = db.prepare("SELECT COUNT(*) as count FROM absences WHERE strftime('%m', start_date) = strftime('%m', 'now')").get() as any;
    
    res.json({
      totalEmployees: totalEmployees.count,
      activeStaff: activeStaff.count,
      monthlyAbsences: monthlyAbsences.count,
      monthlyPayroll: 45200000 // Mocked for now
    });
  });

  app.get("/api/employees", (req, res) => {
    const employees = db.prepare(`
      SELECT e.*, d.name as department_name 
      FROM employees e 
      LEFT JOIN departments d ON e.department_id = d.id
    `).all();
    res.json(employees);
  });

  app.get("/api/employees/:id", (req, res) => {
    const employee = db.prepare(`
      SELECT e.*, d.name as department_name 
      FROM employees e 
      LEFT JOIN departments d ON e.department_id = d.id
      WHERE e.id = ?
    `).get(req.params.id);
    res.json(employee);
  });

  app.post("/api/employees", (req, res) => {
    const { first_name, last_name, email, phone, birth_date, gender, department_id, position, hire_date, contract_type, base_salary } = req.body;
    const matricule = `EMP-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const result = db.prepare(`
      INSERT INTO employees (matricule, first_name, last_name, email, phone, birth_date, gender, department_id, position, hire_date, contract_type, base_salary)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(matricule, first_name, last_name, email, phone, birth_date, gender, department_id, position, hire_date, contract_type, base_salary);
    res.json({ id: result.lastInsertRowid, matricule });
  });

  app.get("/api/absences", (req, res) => {
    const absences = db.prepare(`
      SELECT a.*, e.first_name, e.last_name, d.name as department_name
      FROM absences a
      JOIN employees e ON a.employee_id = e.id
      LEFT JOIN departments d ON e.department_id = d.id
    `).all();
    res.json(absences);
  });

  app.get("/api/config", (req, res) => {
    const configs = db.prepare("SELECT * FROM payroll_configs").all();
    res.json(configs);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
