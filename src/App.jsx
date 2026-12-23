import { useEffect, useState } from "react";
import EmployeeModal from "./components/EmployeeModal";
import { exportCsv } from "./utils/exportCsv";

const SEED = [
  { id: 1, name: "Aarav Sharma", email: "aarav@company.com", department: "Engineering", role: "Frontend Developer", salary: 65000 },
  { id: 2, name: "Priya Verma", email: "priya@company.com", department: "Design", role: "UI Designer", salary: 55000 },
  { id: 3, name: "Rohan Gupta", email: "rohan@company.com", department: "Engineering", role: "Backend Developer", salary: 72000 },
  { id: 4, name: "Neha Singh", email: "neha@company.com", department: "HR", role: "HR Manager", salary: 60000 },
];

const KEY = "employees";

// localStorage se data padhna, nahi mile toh SEED
function loadEmployees() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : SEED;
  } catch {
    return SEED;
  }
}

export default function App() {
  const [employees, setEmployees] = useState(loadEmployees);
  const [department, setDepartment] = useState("All");
  const [modal, setModal] = useState({ open: false, employee: null });

  // employees badalte hi browser mein save
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(employees));
    } catch {
      /* storage band ho toh bhi app chale */
    }
  }, [employees]);

  // KPI values
  const total = employees.length;
  const departments = [...new Set(employees.map((e) => e.department))];
  const average = total
    ? Math.round(employees.reduce((sum, e) => sum + e.salary, 0) / total)
    : 0;

  // Filter ke baad jo employees dikhane hain
  const visible =
    department === "All"
      ? employees
      : employees.filter((e) => e.department === department);

  const closeModal = () => setModal({ open: false, employee: null });

  const handleSave = (data) => {
    if (data.id) {
      // Edit: usi id wale ko badlo
      setEmployees(employees.map((e) => (e.id === data.id ? data : e)));
    } else {
      // Add: naya id banao
      setEmployees([...employees, { ...data, id: Date.now() }]);
    }
    closeModal();
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this employee?")) {
      setEmployees(employees.filter((e) => e.id !== id));
      setDepartment("All"); // filter ka department khali ho sakta hai
    }
  };

  return (
    <main className="app">
      <header className="top">
        <h1>Employee Management</h1>
        <div className="top-actions">
          <button onClick={() => exportCsv(visible)}>Export CSV</button>
          <button className="primary" onClick={() => setModal({ open: true, employee: null })}>
            + Add employee
          </button>
        </div>
      </header>

      <section className="kpis">
        <div className="kpi"><span>Total employees</span><strong>{total}</strong></div>
        <div className="kpi"><span>Departments</span><strong>{departments.length}</strong></div>
        <div className="kpi"><span>Average salary</span><strong>₹{average.toLocaleString("en-IN")}</strong></div>
      </section>

      <div className="tags">
        {["All", ...departments].map((name) => (
          <button
            key={name}
            className={name === department ? "tag active" : "tag"}
            onClick={() => setDepartment(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">No employees found.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Department</th>
                <th>Role</th><th>Salary</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((e) => (
                <tr key={e.id}>
                  <td>{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.department}</td>
                  <td>{e.role}</td>
                  <td>₹{e.salary.toLocaleString("en-IN")}</td>
                  <td className="actions">
                    <button onClick={() => setModal({ open: true, employee: e })}>Edit</button>
                    <button className="danger" onClick={() => handleDelete(e.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal.open && (
        <EmployeeModal employee={modal.employee} onSave={handleSave} onClose={closeModal} />
      )}
    </main>
  );
}