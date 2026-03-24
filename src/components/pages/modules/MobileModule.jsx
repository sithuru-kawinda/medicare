import { useState } from "react";
import { SectionHeader } from "../../common/SectionHeader";
import { StatusBadge } from "../../common/Badge";
import { Icon } from "../../common/Icon";
import { PATHS } from "../../common/Icon";
import { VISIT_DATA } from "../../../data/mockData";

export const MobileModule = () => {
  const [sel, setSel] = useState(null);
  const [note, setNote] = useState("");
  const myVisits = VISIT_DATA.slice(0, 3);
  
  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(18px, 5vw, 22px)", fontWeight: 800, marginBottom: 8, letterSpacing: "-.02em", color: "var(--text-primary)" }}>
        Staff Mobile PWA
      </h2>
      <p style={{ fontSize: "clamp(12px, 3vw, 13px)", color: "var(--text-tertiary)", marginBottom: 20 }}>
        Simulating Dr. Sarah Mitchell · Android · GPS Active
      </p>
      
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 320px) 1fr)", 
        gap: 20 
      }}>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg, #3b82f6, #60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "white" }}>
              SM
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>Dr. Sarah Mitchell</div>
              <div style={{ fontSize: 12, color: "#10b981", display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", animation: "blink 2s infinite" }} /> Online · GPS Active
              </div>
            </div>
          </div>
          
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 12 }}>
            My Visits
          </div>
          
          {myVisits.map(v => (
            <div key={v.id} onClick={() => setSel(v)}
              style={{ padding: 12, borderRadius: 12, marginBottom: 10, cursor: "pointer", border: `2px solid ${sel?.id === v.id ? "#3b82f6" : "var(--border)"}`, background: sel?.id === v.id ? "#dbeafe" : "var(--bg-tertiary)", transition: "all .15s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, flexWrap: "wrap", gap: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 13, color: "var(--text-primary)" }}>{v.patient}</span>
                {<StatusBadge status={v.status} />}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-tertiary)" }}>{v.time} · {v.address.split(",")[0]}</div>
            </div>
          ))}
        </div>

        {sel ? (
          <div className="card fade-up">
            <SectionHeader title={sel.patient} sub={sel.address} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 24 }}>
              {[["Time", sel.time], ["Vehicle", sel.vehicle], ["Team", sel.team], ["Status", sel.status]].map(([k, v]) => (
                <div key={k} style={{ background: "var(--bg-tertiary)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 16px" }}>
                  <div style={{ fontSize: 11, color: "var(--text-tertiary)", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 4 }}>{k}</div>
                  <div style={{ fontSize: "clamp(12px, 3vw, 14px)", color: "var(--text-primary)", fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            
            <div style={{ marginBottom: 20 }}>
              <label>Clinical Notes & Diagnosis</label>
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={4} placeholder="Enter diagnosis, observations, treatment plan..." />
            </div>
            
            <div style={{ marginBottom: 20 }}>
              <label>Medicines Dispensed</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {["Paracetamol 500mg", "Amoxicillin 500mg", "Omeprazole 20mg"].map(m => (
                  <label key={m} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 10, border: "1px solid var(--border)", cursor: "pointer", fontSize: 13, color: "var(--text-secondary)", background: "var(--bg-tertiary)", textTransform: "none", letterSpacing: "normal" }}>
                    <input type="checkbox" style={{ accentColor: "#3b82f6", width: "auto" }} /> {m}
                  </label>
                ))}
              </div>
            </div>
            
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #3b82f6", background: "transparent", cursor: "pointer", fontSize: 13, fontWeight: 600, color: "#3b82f6", fontFamily: "var(--font-body)" }}>
                Mark In Progress
              </button>
              <button style={{ flex: 1, padding: 12, borderRadius: 10, border: "none", background: "#3b82f6", cursor: "pointer", fontSize: 13, fontWeight: 700, color: "white", fontFamily: "var(--font-display)" }}>
                ✓ Complete Visit
              </button>
            </div>
          </div>
        ) : (
          <div className="card" style={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 14, color: "var(--text-tertiary)", minHeight: 280 }}>
            <Icon path={PATHS.mobile} size={48} color="var(--text-muted)" />
            <span style={{ fontSize: 14 }}>Select a visit to view details</span>
          </div>
        )}
      </div>
    </div>
  );
};