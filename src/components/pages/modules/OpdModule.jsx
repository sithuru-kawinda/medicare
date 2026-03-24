import { useState } from "react";
import { SectionHeader } from "../../common/SectionHeader";
import { StatCard } from "../../common/StatCard";
import { StatusBadge } from "../../common/Badge";
import { Icon } from "../../common/Icon";
import { PATHS } from "../../common/Icon";
import { Modal } from "../../common/Modal";
import { QUEUE_DATA } from "../../../data/mockData";

export const OpdModule = () => {
  const [queue, setQueue] = useState(QUEUE_DATA);
  const [search, setSearch] = useState("");
  const [showQueueModal, setShowQueueModal] = useState(false);
  const [newPatient, setNewPatient] = useState({
    token: "", patient: "", age: "", reason: "", status: "waiting", doctor: null
  });

  const handleAddToQueue = () => {
    if (newPatient.patient && newPatient.reason) {
      const newToken = `T${String(queue.length + 1).padStart(3, '0')}`;
      setQueue([...queue, { ...newPatient, token: newToken, age: Number(newPatient.age) || 0 }]);
      setShowQueueModal(false);
      setNewPatient({ token: "", patient: "", age: "", reason: "", status: "waiting", doctor: null });
    }
  };

  const filtered = queue.filter(q => q.patient.toLowerCase().includes(search.toLowerCase()));

  const stats = {
    total: queue.length,
    consulting: queue.filter(q => q.status === "consulting").length,
    waiting: queue.filter(q => q.status === "waiting").length,
    completed: queue.filter(q => q.status === "completed").length
  };

  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 5vw, 24px)", fontWeight: 800, marginBottom: 20, color: "var(--text-primary)" }}>
        OPD Management
      </h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard icon="users" label="Today's Patients" value={stats.total} color="#3b82f6" />
        <StatCard icon="opd" label="Consulting Now" value={stats.consulting} color="#60a5fa" />
        <StatCard icon="time" label="Waiting" value={stats.waiting} color="#f59e0b" />
        <StatCard icon="check" label="Completed" value={stats.completed} color="#10b981" />
      </div>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
        <div className="card fade-up" style={{ padding: 16 }}>
          <SectionHeader title="Queue" action="Register" onAction={() => setShowQueueModal(true)} />
          {queue.map(q => (
            <div key={q.token} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12, marginBottom: 10, border: `2px solid ${q.status === "consulting" ? "#3b82f6" : "#e2e8f0"}`, background: q.status === "consulting" ? "#dbeafe" : "#f8fafc" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: q.status === "consulting" ? "#3b82f6" : "white", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: q.status === "consulting" ? "white" : "#64748b" }}>{q.token}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{q.patient}</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>{q.reason}</div>
              </div>
              <StatusBadge status={q.status} />
            </div>
          ))}
        </div>
        
        <div className="card fade-up fade-up-2">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>Patient Records</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "6px 12px" }}>
              <Icon path={PATHS.search} size={14} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." style={{ width: "clamp(120px, 30vw, 180px)", border: "none", background: "transparent", padding: 0 }} />
            </div>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ minWidth: 500, width: "100%" }}>
              <thead><tr><th>Token</th><th>Patient</th><th>Age</th><th>Reason</th><th>Doctor</th><th>Status</th></tr></thead>
              <tbody>
                {filtered.map(q => (
                  <tr key={q.token}>
                    <td style={{ fontFamily: "monospace", fontWeight: 800, color: "#3b82f6" }}>{q.token}</td>
                    <td style={{ fontWeight: 500 }}>{q.patient}</td>
                    <td>{q.age}</td>
                    <td>{q.reason}</td>
                    <td>{q.doctor || <span style={{ color: "#94a3b8" }}>Pending</span>}</td>
                    <td><StatusBadge status={q.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Queue Register Modal */}
      <Modal isOpen={showQueueModal} onClose={() => setShowQueueModal(false)} title="Register New Patient">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Patient Name *</label>
            <input type="text" placeholder="Full Name" value={newPatient.patient} onChange={(e) => setNewPatient({ ...newPatient, patient: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Age</label>
            <input type="number" placeholder="35" value={newPatient.age} onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Reason *</label>
            <input type="text" placeholder="Fever, Cold, etc." value={newPatient.reason} onChange={(e) => setNewPatient({ ...newPatient, reason: e.target.value })} style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: "1px solid #e2e8f0" }} />
          </div>
        </div>
        <button onClick={handleAddToQueue} style={{ width: "100%", background: "linear-gradient(135deg, #3b82f6, #60a5fa)", color: "white", border: "none", padding: "12px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", marginTop: 20 }}>Register to Queue</button>
      </Modal>
    </div>
  );
};