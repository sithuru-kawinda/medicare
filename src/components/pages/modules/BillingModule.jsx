import { useState } from "react";
import { SectionHeader } from "../../common/SectionHeader";
import { StatCard } from "../../common/StatCard";
import { StatusBadge } from "../../common/Badge";
import { Icon } from "../../common/Icon";
import { PATHS } from "../../common/Icon";
import { Modal } from "../../common/Modal";
import { INVOICE_DATA } from "../../../data/mockData";

export const BillingModule = () => {
  const [invoices, setInvoices] = useState(INVOICE_DATA);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    patient: "", date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    consult: "", travel: "", medicine: "", status: "pending"
  });

  const handleAddInvoice = () => {
    if (newInvoice.patient && newInvoice.consult) {
      const newId = `INV-${String(invoices.length + 1).padStart(3, '0')}`;
      setInvoices([{
        ...newInvoice,
        id: newId,
        consult: Number(newInvoice.consult),
        travel: Number(newInvoice.travel) || 0,
        medicine: Number(newInvoice.medicine) || 0
      }, ...invoices]);
      setShowInvoiceModal(false);
      setNewInvoice({ patient: "", date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), consult: "", travel: "", medicine: "", status: "pending" });
    }
  };

  const stats = {
    totalRevenue: invoices.reduce((sum, inv) => sum + (inv.status === 'paid' ? inv.consult + inv.travel + inv.medicine : 0), 0),
    paid: invoices.filter(i => i.status === 'paid').length,
    pending: invoices.filter(i => i.status === 'pending').length,
    overdue: invoices.filter(i => i.status === 'overdue').length
  };

  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 5vw, 24px)", fontWeight: 800, marginBottom: 20, color: "var(--text-primary)" }}>
        Billing & Invoice Module
      </h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard icon="chart" label="Monthly Revenue" value={`LKR ${stats.totalRevenue.toLocaleString()}`} color="#3b82f6" />
        <StatCard icon="check" label="Paid Invoices" value={stats.paid} color="#10b981" />
        <StatCard icon="alert" label="Pending" value={stats.pending} color="#f59e0b" />
        <StatCard icon="x" label="Overdue" value={stats.overdue} color="#ef4444" />
      </div>
      
      <div className="card fade-up">
        <SectionHeader title="All Invoices" action="New Invoice" onAction={() => setShowInvoiceModal(true)} />
        <div style={{ overflowX: "auto" }}>
          <table style={{ minWidth: 700, width: "100%" }}>
            <thead>
              <tr><th>Invoice</th><th>Patient</th><th>Date</th><th>Consult</th><th>Travel</th><th>Medicine</th><th>Total</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {invoices.map(inv => {
                const total = inv.consult + inv.travel + inv.medicine;
                return (
                  <tr key={inv.id}>
                    <td style={{ fontFamily: "monospace", fontWeight: 700, color: "#3b82f6" }}>{inv.id}</td>
                    <td style={{ fontWeight: 500 }}>{inv.patient}</td>
                    <td>{inv.date}</td>
                    <td>LKR {inv.consult.toLocaleString()}</td>
                    <td>LKR {inv.travel.toLocaleString()}</td>
                    <td>LKR {inv.medicine.toLocaleString()}</td>
                    <td style={{ fontWeight: 700 }}>LKR {total.toLocaleString()}</td>
                    <td><StatusBadge status={inv.status} /></td>
                    <td><button style={{ padding: "5px 12px", borderRadius: 8, border: "1px solid #e2e8f0", background: "transparent", cursor: "pointer" }}><Icon path={PATHS.eye} size={12} /> PDF</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Invoice Modal */}
      <Modal isOpen={showInvoiceModal} onClose={() => setShowInvoiceModal(false)} title="Create New Invoice" size="lg">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Patient Name *</label>
            <input type="text" placeholder="Full Name" value={newInvoice.patient} onChange={(e) => setNewInvoice({ ...newInvoice, patient: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Consultation Fee (LKR) *</label>
            <input type="number" placeholder="3500" value={newInvoice.consult} onChange={(e) => setNewInvoice({ ...newInvoice, consult: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Travel Fee (LKR)</label>
            <input type="number" placeholder="800" value={newInvoice.travel} onChange={(e) => setNewInvoice({ ...newInvoice, travel: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Medicine Cost (LKR)</label>
            <input type="number" placeholder="1200" value={newInvoice.medicine} onChange={(e) => setNewInvoice({ ...newInvoice, medicine: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Status</label>
            <select value={newInvoice.status} onChange={(e) => setNewInvoice({ ...newInvoice, status: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }}>
              <option>pending</option><option>paid</option><option>overdue</option>
            </select>
          </div>
        </div>
        <button onClick={handleAddInvoice} style={{ width: "100%", background: "linear-gradient(135deg, #3b82f6, #60a5fa)", color: "white", border: "none", padding: "12px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 20 }}>Create Invoice</button>
      </Modal>
    </div>
  );
};