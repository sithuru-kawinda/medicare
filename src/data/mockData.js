export const STAFF_DATA = [
  { id: 1, name: "Dr. Sarah Mitchell", role: "Doctor", status: "active", visits: 12, phone: "077-234-5678" },
  { id: 2, name: "Nurse James Perera", role: "Nurse", status: "active", visits: 18, phone: "071-345-6789" },
  { id: 3, name: "Dr. Anil Fernando", role: "Doctor", status: "on-leave", visits: 9, phone: "070-456-7890" },
  { id: 4, name: "Driver Ravi Kumar", role: "Driver", status: "active", visits: 25, phone: "076-567-8901" },
  { id: 5, name: "Nurse Priya Silva", role: "Nurse", status: "active", visits: 15, phone: "075-678-9012" },
];

export const VEHICLE_DATA = [
  { id: 1, reg: "WP-CAP-1234", type: "Ambulance", driver: "Ravi Kumar", status: "deployed", loc: "Colombo 03" },
  { id: 2, reg: "WP-CAP-5678", type: "Medical Van", driver: "Unassigned", status: "available", loc: "Base" },
  { id: 3, reg: "WP-CAP-9012", type: "Medical Van", driver: "Sunil Perera", status: "maintenance", loc: "Garage" },
];

export const VISIT_DATA = [
  { id: 1, patient: "Mr. Kamal Bandara", address: "No.45, Galle Rd, Colombo 03", team: "Dr. Mitchell + Nurse Perera", time: "09:00 AM", status: "completed", vehicle: "WP-CAP-1234" },
  { id: 2, patient: "Mrs. Nilmini Wijesinghe", address: "No.12, Baseline Rd, Colombo 09", team: "Dr. Fernando", time: "11:30 AM", status: "in-progress", vehicle: "WP-CAP-1234" },
  { id: 3, patient: "Master Tharindu Jayawardene", address: "No.78, Kotte Rd, Rajagiriya", team: "Nurse Silva", time: "02:00 PM", status: "scheduled", vehicle: "WP-CAP-5678" },
  { id: 4, patient: "Mrs. Chamari Dias", address: "No.23, Nawala Rd, Nugegoda", team: "Dr. Mitchell", time: "04:00 PM", status: "scheduled", vehicle: "WP-CAP-5678" },
];

export const INVOICE_DATA = [
  { id: "INV-001", patient: "Mr. Kamal Bandara", date: "24 Mar 2026", consult: 3500, travel: 800, medicine: 1200, status: "paid" },
  { id: "INV-002", patient: "Mrs. Nilmini Wijesinghe", date: "24 Mar 2026", consult: 4500, travel: 1200, medicine: 2800, status: "pending" },
  { id: "INV-003", patient: "Mrs. Chamari Dias", date: "23 Mar 2026", consult: 3500, travel: 600, medicine: 450, status: "paid" },
  { id: "INV-004", patient: "Mr. Rohan Mendis", date: "22 Mar 2026", consult: 5000, travel: 1500, medicine: 3200, status: "overdue" },
];

export const MED_DATA = [
  { id: 1, name: "Amoxicillin 500mg", batch: "B2024-01", expiry: "Jun 2026", warehouse: 450, vehicles: 80, low: false },
  { id: 2, name: "Paracetamol 500mg", batch: "B2024-02", expiry: "Dec 2025", warehouse: 30, vehicles: 15, low: true },
  { id: 3, name: "Metformin 500mg", batch: "B2024-03", expiry: "Mar 2026", warehouse: 8, vehicles: 5, low: true },
  { id: 4, name: "Atorvastatin 20mg", batch: "B2024-04", expiry: "Aug 2026", warehouse: 320, vehicles: 60, low: false },
  { id: 5, name: "Omeprazole 20mg", batch: "B2024-05", expiry: "Jan 2027", warehouse: 180, vehicles: 40, low: false },
];

export const QUEUE_DATA = [
  { token: "T001", patient: "Mr. Lasith Malinga", age: 42, reason: "Chest pain", status: "consulting", doctor: "Dr. Fernando" },
  { token: "T002", patient: "Mrs. Anoma Weerasinghe", age: 28, reason: "Fever", status: "waiting", doctor: null },
  { token: "T003", patient: "Baby Sachini Rathnayake", age: 2, reason: "Vaccination", status: "waiting", doctor: null },
  { token: "T004", patient: "Mr. Pradeep Kumara", age: 55, reason: "Follow-up", status: "waiting", doctor: null },
];

export const NOTIF_DATA = [
  { id: 1, type: "appointment", msg: "Appointment confirmed — Mrs. Nilmini Wijesinghe today 11:30 AM", time: "10 min ago", read: false },
  { id: 2, type: "stock", msg: "Low stock alert: Paracetamol 500mg below threshold (30 units)", time: "1 hr ago", read: false },
  { id: 3, type: "visit", msg: "Visit completed: Mr. Kamal Bandara — Dr. Mitchell", time: "2 hr ago", read: true },
  { id: 4, type: "invoice", msg: "Invoice INV-004 is overdue — Mr. Rohan Mendis", time: "Yesterday", read: true },
  { id: 5, type: "reminder", msg: "Follow-up reminder: Mrs. Chamari Dias in 2 days", time: "Yesterday", read: true },
];