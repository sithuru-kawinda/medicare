import { SectionHeader } from "../../common/SectionHeader";
import { StatCard } from "../../common/StatCard";
import { StatusBadge } from "../../common/Badge";
import { VISIT_DATA, NOTIF_DATA } from "../../../data/mockData";

export const DashboardModule = () => (
  <div>
    <div style={{ marginBottom: 28 }}>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 5vw, 24px)", fontWeight: 800, letterSpacing: "-.02em", margin: "0 0 4px", color: "var(--text-primary)" }}>
        Good morning, Admin
      </h2>
      <p style={{ color: "var(--text-tertiary)", fontSize: "clamp(12px, 3vw, 14px)", margin: 0 }}>Tuesday, 24 March 2026 · Operations Overview</p>
    </div>
    
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
      gap: 16, 
      marginBottom: 24 
    }}>
      <StatCard icon="users" label="Active Staff" value="12" sub="3 on leave" color="#3b82f6" delay={0} />
      <StatCard icon="fleet" label="Vehicles Active" value="2/3" sub="1 maintenance" color="#60a5fa" delay={0.08} />
      <StatCard icon="time" label="Visits Today" value="8" sub="3 completed" color="#8b5cf6" delay={0.16} />
      <StatCard icon="invoice" label="Revenue Today" value="LKR 28,400" sub="4 invoices" color="#f59e0b" delay={0.24} />
    </div>
    
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
      gap: 20 
    }}>
      <div className="card fade-up">
        <SectionHeader title="Today's Visits" />
        <div style={{ overflowX: "auto" }}>
          <table style={{ minWidth: 300 }}>
            <thead>
              <tr><th>Patient</th><th>Time</th><th>Status</th></tr>
            </thead>
            <tbody>
              {VISIT_DATA.map(v => (
                <tr key={v.id}>
                  <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>{v.patient}</td>
                  <td>{v.time}</td>
                  <td>{<StatusBadge status={v.status} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="card fade-up fade-up-2">
        <SectionHeader title="Unread Alerts" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {NOTIF_DATA.filter(n => !n.read).map(n => {
            const typeColor = { appointment: "#3b82f6", stock: "#ef4444", visit: "#10b981", invoice: "#f59e0b" };
            return (
              <div key={n.id} style={{ padding: "12px 14px", borderRadius: 12, background: "var(--bg-tertiary)", border: "1px solid var(--border)" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: typeColor[n.type] || "var(--text-muted)", marginTop: 4, flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: "clamp(12px, 3vw, 13px)", color: "var(--text-secondary)", margin: "0 0 4px", lineHeight: 1.5 }}>{n.msg}</p>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{n.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </div>
);