// Employees ki list ko CSV file bana kar download karta hai
export function exportCsv(employees) {
    const header = ["Name", "Email", "Department", "Role", "Salary"];

    // Har value ko "..." mein band karta hai, taaki comma se CSV na toote
    const cell = (value) => `"${String(value).replace(/"/g, '""')}"`;

    const rows = employees.map((e) =>
        [e.name, e.email, e.department, e.role, e.salary].map(cell).join(",")
    );

    const csv = [header.join(","), ...rows].join("\n");

    // Text se file banao aur browser se download karwao
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "employees.csv";
    link.click();
    URL.revokeObjectURL(url);
}