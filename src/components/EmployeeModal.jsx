import { useState } from "react";

const EMPTY = { name: "", email: "", department: "", role: "", salary: "" };
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Add / Edit ka popup. employee = null matlab naya employee
export default function EmployeeModal({ employee, onSave, onClose }) {
    const [form, setForm] = useState(employee || EMPTY);
    const [errors, setErrors] = useState({});

    // Jis field mein type kiya, sirf wahi update hoti hai
    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const found = {};
        if (!form.name.trim()) found.name = "Name is required.";
        if (!emailRegex.test(form.email.trim())) found.email = "Enter a valid email.";
        if (!form.department.trim()) found.department = "Department is required.";
        if (!form.role.trim()) found.role = "Role is required.";
        if (!(Number(form.salary) > 0)) found.salary = "Enter a salary above 0.";

        setErrors(found);
        if (Object.keys(found).length > 0) return;

        onSave({ ...form, salary: Number(form.salary) });
    };

    const fields = [
        ["name", "Name", "text"],
        ["email", "Email", "email"],
        ["department", "Department", "text"],
        ["role", "Role", "text"],
        ["salary", "Salary (₹)", "number"],
    ];

    return (
        <div className="overlay" onClick={onClose}>
            {/* stopPropagation: popup ke andar click karne par band na ho */}
            <form
                className="modal"
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleSubmit}
                noValidate
            >
                <h2>{employee ? "Edit employee" : "Add employee"}</h2>
                {fields.map(([name, label, type]) => (
                    <div key={name}>
                        <label htmlFor={name}>{label}</label>
                        <input
                            id={name}
                            name={name}
                            type={type}
                            value={form[name]}
                            onChange={handleChange}
                        />
                        <small className="error">{errors[name]}</small>
                    </div>
                ))}
                <div className="modal-actions">
                    <button type="button" onClick={onClose}>Cancel</button>
                    <button type="submit" className="primary">Save</button>
                </div>
            </form>
        </div>
    );
}