import { SectionHeader } from "../../common/SectionHeader";
import { StatCard } from "../../common/StatCard";
import { Icon } from "../../common/Icon";
import { PATHS } from "../../common/Icon";
import { NOTIF_DATA } from "../../../data/mockData";

export const NotificationModule = () => {
  const typeColors = {
    appointment: "#3b82f6",
    stock: "#ef4444",
    visit: "#10b981",
    invoice: "#f59e0b",
    reminder: "#8b5cf6"
  };
  
  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px, 5vw, 22px)", fontWeight: 800, marginBottom: 20, letterSpacing: "-.02em", color: "var(--text-primary)" }}>
        Notification System
      </h2>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard icon="bell" label="Sent Today" value="24" color="#3b82f6" delay={0} />
        <StatCard icon="check" label="Delivered" value="22" color="#10b981" delay={0.06} />
        <StatCard icon="send" label="SMS Sent" value="18" color="#60a5fa" delay={0.12} />
        <StatCard icon="alert" label="Failed" value="2" color="#ef4444" delay={0.18} />
      </div>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
        gap: 20 
      }}>
        <div className="card fade-up">
          <SectionHeader title="Notification Log" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {NOTIF_DATA.map(n => {
              const col = typeColors[n.type] || "var(--text-muted)";
              return (
                <div key={n.id} style={{ display: "flex", gap: 12, padding: "14px 16px", borderRadius: 12, background: n.read ? "var(--bg-tertiary)" : "#dbeafe", border: `1px solid ${n.read ? "var(--border)" : "#bfdbfe"}` }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: col, marginTop: 4, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, flexWrap: "wrap", gap: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: col, textTransform: "uppercase", letterSpacing: ".05em" }}>{n.type}</span>
                      <span style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{n.time}</span>
                    </div>
                    <p style={{ fontSize: "clamp(12px, 3vw, 13px)", color: "var(--text-secondary)", margin: 0, lineHeight: 1.5 }}>{n.msg}</p>
                  </div>
                  {!n.read && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6", flexShrink: 0, marginTop: 4 }} />}
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="card fade-up fade-up-2">
          <SectionHeader title="Send Notification" />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[["Type", ["Appointment", "Reminder", "Invoice", "Alert"]], ["Channel", ["SMS", "Email", "Both"]], ["Recipient", ["All Patients", "All Staff", "Specific Patient"]]].map(([lbl, opts]) => (
              <div key={lbl}>
                <label>{lbl}</label>
                <select>
                  {opts.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            ))}
            <div>
              <label>Message</label>
              <textarea rows={3} placeholder="Enter notification message..." />
            </div>
            <button className="btn-primary" style={{ width: "100%", justifyContent: "center", borderRadius: 10 }}>
              <Icon path={PATHS.send} size={14} color="white" /> Send Notification
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};