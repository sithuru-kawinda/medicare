import { Icon } from "../common/Icon";
import { PATHS } from "../common/Icon";

export const Header = ({ activeLabel, unreadCount, onNotificationClick, onMenuClick, isMobile }) => (
  <header style={{ 
    background: "white", 
    borderBottom: "1px solid #e2e8f0", 
    padding: "0 clamp(12px, 4vw, 32px)", 
    height: "clamp(56px, 8vh, 64px)", 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "space-between", 
    flexShrink: 0,
    gap: "clamp(10px, 3vw, 20px)"
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3vw, 20px)" }}>
      {isMobile && (
        <button 
          onClick={onMenuClick}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "#64748b",
            padding: 8,
            borderRadius: 8,
            display: "flex",
            alignItems: "center"
          }}
        >
          <Icon path={PATHS.menu} size={20} color="currentColor" />
        </button>
      )}
      <div style={{ 
        fontSize: "clamp(12px, 3vw, 14px)", 
        color: "#64748b",
        display: "flex",
        flexWrap: "wrap",
        gap: 4
      }}>
        <span>MediCare</span> 
        <span style={{ opacity: 0.4 }}>›</span>
        <span style={{ color: "#0f172a", fontWeight: 600, wordBreak: "break-word" }}>{activeLabel}</span>
      </div>
    </div>
    
    <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3vw, 20px)" }}>
      <button 
        onClick={onNotificationClick}
        style={{ 
          position: "relative", 
          background: "transparent", 
          border: "none", 
          cursor: "pointer", 
          color: "#64748b", 
          padding: 8, 
          borderRadius: 10, 
          display: "flex", 
          transition: "all 0.2s" 
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#f1f5f9"; e.currentTarget.style.color = "#0f172a"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#64748b"; }}>
        <Icon path={PATHS.bell} size={20} color="currentColor" />
        {unreadCount > 0 && (
          <span style={{ 
            position: "absolute", 
            top: 4, 
            right: 4, 
            width: 8, 
            height: 8, 
            borderRadius: "50%", 
            background: "#ef4444",
            animation: "blink 2s infinite"
          }} />
        )}
      </button>
      
      <div style={{ display: "flex", alignItems: "center", gap: "clamp(8px, 2vw, 12px)" }}>
        <div style={{ 
          width: "clamp(32px, 6vw, 38px)", 
          height: "clamp(32px, 6vw, 38px)", 
          borderRadius: "50%", 
          background: "linear-gradient(135deg, #3b82f6, #60a5fa)", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          fontFamily: "var(--font-display)", 
          fontWeight: 700, 
          fontSize: "clamp(12px, 3vw, 14px)", 
          color: "white", 
          boxShadow: "0 2px 8px rgba(59,130,246,0.2)",
          flexShrink: 0
        }}>
          A
        </div>
        {!isMobile && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "clamp(12px, 3vw, 14px)", fontWeight: 600, color: "#0f172a", lineHeight: 1.3 }}>Admin User</div>
            <div style={{ fontSize: "clamp(10px, 2.5vw, 12px)", color: "#64748b" }}>Super Administrator</div>
          </div>
        )}
      </div>
    </div>
  </header>
);