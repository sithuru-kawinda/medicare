export const Badge = ({ color = "blue", children }) => {
  const colors = {
    blue:   { bg: "#dbeafe", text: "#1e40af", border: "#bfdbfe" },
    green:  { bg: "#d1fae5", text: "#065f46", border: "#a7f3d0" },
    amber:  { bg: "#fed7aa", text: "#92400e", border: "#fed7aa" },
    red:    { bg: "#fee2e2", text: "#991b1b", border: "#fecaca" },
    teal:   { bg: "#cffafe", text: "#0e7490", border: "#cffafe" },
    purple: { bg: "#ede9fe", text: "#5b21b6", border: "#ddd6fe" },
    gray:   { bg: "#f1f5f9", text: "#475569", border: "#e2e8f0" },
  };
  const c = colors[color] || colors.gray;
  return (
    <span style={{ 
      background: c.bg, 
      color: c.text, 
      border: `1px solid ${c.border}`, 
      borderRadius: 20, 
      padding: "4px 12px", 
      fontSize: 12, 
      fontWeight: 600, 
      whiteSpace: "nowrap", 
      display: "inline-block" 
    }}>
      {children}
    </span>
  );
};

export const StatusBadge = ({ status }) => {
  const map = {
    active: "blue", "on-leave": "amber", deployed: "teal", available: "green",
    maintenance: "red", completed: "green", "in-progress": "blue",
    scheduled: "gray", paid: "green", pending: "amber", overdue: "red",
    consulting: "blue", waiting: "gray", low: "red", ok: "green",
  };
  return <Badge color={map[status] || "gray"}>{status.replace("-"," ")}</Badge>;
};