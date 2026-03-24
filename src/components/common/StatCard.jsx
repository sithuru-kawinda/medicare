import { Icon } from "./Icon";
import { PATHS } from "./Icon";

export const StatCard = ({ icon, label, value, sub, color = "#3b82f6", delay = 0 }) => (
  <div className={`card fade-up`} style={{ 
    animationDelay: `${delay}s`, 
    display: "flex", 
    gap: 16, 
    alignItems: "center", 
    padding: "20px",
    transition: "all 0.3s"
  }}>
    <div style={{ 
      width: 52, 
      height: 52, 
      borderRadius: 14, 
      background: `${color}10`, 
      border: `1px solid ${color}20`, 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      flexShrink: 0 
    }}>
      <Icon path={PATHS[icon]} size={24} color={color} />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ 
        fontFamily: "var(--font-display)", 
        fontSize: "clamp(20px, 4vw, 28px)", 
        fontWeight: 800, 
        color: "var(--text-primary)", 
        lineHeight: 1.2 
      }}>
        {value}
      </div>
      <div style={{ fontSize: 13, color: "var(--text-tertiary)", marginTop: 4 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{sub}</div>}
    </div>
  </div>
);