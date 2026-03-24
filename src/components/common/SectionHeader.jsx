import { Icon } from "./Icon";
import { PATHS } from "./Icon";

export const SectionHeader = ({ title, sub, action, onAction }) => (
  <div style={{ 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "flex-start", 
    marginBottom: 20,
    flexWrap: "wrap",
    gap: 12
  }}>
    <div>
      <h3 style={{ 
        fontFamily: "var(--font-display)", 
        fontSize: 18, 
        fontWeight: 700, 
        color: "var(--text-primary)", 
        margin: 0 
      }}>
        {title}
      </h3>
      {sub && <p style={{ fontSize: 13, color: "var(--text-tertiary)", margin: "4px 0 0" }}>{sub}</p>}
    </div>
    {action && (
      <button onClick={onAction} className="btn-primary" style={{ padding: "8px 18px", fontSize: 13, borderRadius: 10 }}>
        <Icon path={PATHS.plus} size={14} color="white" /> {action}
      </button>
    )}
  </div>
);