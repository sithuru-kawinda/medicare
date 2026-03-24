import { useState, useEffect } from "react";
import { Icon } from "../common/Icon";
import { PATHS } from "../common/Icon";

const NAV = [
  { id: "overview", label: "Dashboard", icon: "home" },
  { id: "fleet", label: "Fleet & Admin", icon: "fleet" },
  { id: "mobile", label: "Staff Mobile", icon: "mobile" },
  { id: "billing", label: "Billing", icon: "invoice" },
  { id: "inventory", label: "Inventory", icon: "box" },
  { id: "opd", label: "OPD", icon: "opd" },
  { id: "notif", label: "Notifications", icon: "bell" },
];

export const Sidebar = ({ active, setActive, onHome, unreadCount, isOpen, isMobile, onClose }) => {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (isMobile) {
      setCollapsed(false);
    }
  }, [isMobile]);

  const sidebarStyles = {
    position: isMobile ? "fixed" : "relative",
    width: collapsed && !isMobile ? 72 : "clamp(240px, 25vw, 280px)",
    height: "100%",
    background: "#0f172a",
    borderRight: "1px solid #1e293b",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    overflow: "hidden",
    zIndex: 999,
    transform: isMobile && !isOpen ? "translateX(-100%)" : "translateX(0)",
    boxShadow: isMobile ? "2px 0 8px rgba(0,0,0,0.15)" : "none"
  };

  return (
    <aside style={sidebarStyles}>
      {/* Logo Section */}
      <div style={{ 
        padding: collapsed && !isMobile ? "clamp(16px, 3vh, 20px) clamp(8px, 2vw, 12px)" : "clamp(16px, 3vh, 20px) clamp(16px, 4vw, 24px)", 
        borderBottom: "1px solid #1e293b", 
        display: "flex", 
        alignItems: "center", 
        gap: 12, 
        cursor: "pointer",
        minHeight: "clamp(60px, 8vh, 72px)"
      }} onClick={onHome}>
        <div style={{ 
          width: "clamp(32px, 6vw, 40px)", 
          height: "clamp(32px, 6vw, 40px)", 
          borderRadius: "clamp(10px, 2vw, 12px)", 
          background: "linear-gradient(135deg, #3b82f6, #60a5fa)", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          flexShrink: 0,
          boxShadow: "0 4px 12px rgba(59,130,246,0.2)"
        }}>
          <Icon path={PATHS.heart} size={collapsed && !isMobile ? 18 : 20} color="white" />
        </div>
        {(!collapsed || isMobile) && (
          <div style={{ overflow: "hidden" }}>
            <div style={{ 
              fontFamily: "var(--font-display)", 
              fontWeight: 800, 
              fontSize: "clamp(16px, 4vw, 18px)", 
              letterSpacing: "-0.01em", 
              color: "white",
              whiteSpace: "nowrap"
            }}>
              Medi<span style={{ color: "#3b82f6" }}>Care</span>
            </div>
            <div style={{ 
              fontSize: "clamp(9px, 2vw, 11px)", 
              color: "#94a3b8",
              whiteSpace: "nowrap"
            }}>Home Health Platform</div>
          </div>
        )}
      </div>

      {/* Close button for mobile */}
      {isMobile && (
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "clamp(16px, 3vh, 20px)",
            right: "clamp(16px, 3vw, 20px)",
            background: "transparent",
            border: "none",
            color: "#94a3b8",
            cursor: "pointer",
            padding: 4,
            borderRadius: 8,
            zIndex: 10
          }}
        >
          <Icon path={PATHS.x} size={20} color="currentColor" />
        </button>
      )}

      {/* Navigation */}
      <nav style={{ 
        flex: 1, 
        padding: "clamp(12px, 2vh, 16px) clamp(8px, 2vw, 12px)", 
        overflowY: "auto",
        overflowX: "hidden"
      }}>
        {NAV.map(item => {
          const isActive = active === item.id;
          return (
            <button 
              key={item.id} 
              onClick={() => setActive(item.id)}
              style={{ 
                width: "100%", 
                display: "flex", 
                alignItems: "center", 
                gap: "clamp(10px, 2vw, 12px)", 
                padding: collapsed && !isMobile ? "clamp(10px, 2vh, 12px)" : "clamp(10px, 2vh, 12px) clamp(12px, 3vw, 14px)", 
                borderRadius: "clamp(10px, 2vw, 12px)", 
                border: "none", 
                cursor: "pointer", 
                marginBottom: 4, 
                textAlign: "left", 
                position: "relative",
                background: isActive ? "#3b82f6" : "transparent", 
                color: isActive ? "white" : "#94a3b8", 
                transition: "all 0.2s",
                fontFamily: "var(--font-body)",
                fontWeight: isActive ? 600 : 500,
                whiteSpace: "nowrap"
              }}
              onMouseEnter={e => { 
                if (!isActive && !collapsed) {
                  e.currentTarget.style.background = "#334155"; 
                  e.currentTarget.style.color = "white"; 
                } 
              }}
              onMouseLeave={e => { 
                if (!isActive && !collapsed) {
                  e.currentTarget.style.background = "transparent"; 
                  e.currentTarget.style.color = "#94a3b8"; 
                } 
              }}>
              <Icon path={PATHS[item.icon]} size={collapsed && !isMobile ? 18 : 20} color="currentColor" />
              {(!collapsed || isMobile) && (
                <span style={{ fontSize: "clamp(13px, 3vw, 14px)" }}>{item.label}</span>
              )}
              {item.id === "notif" && unreadCount > 0 && (!collapsed || isMobile) && (
                <span style={{ 
                  marginLeft: "auto", 
                  background: "#ef4444", 
                  color: "white", 
                  borderRadius: 20, 
                  fontSize: "clamp(10px, 2vw, 11px)", 
                  fontWeight: 700, 
                  padding: "2px 8px",
                  minWidth: "clamp(20px, 4vw, 24px)",
                  textAlign: "center"
                }}>
                  {unreadCount}
                </span>
              )}
              {item.id === "notif" && unreadCount > 0 && collapsed && !isMobile && (
                <div style={{ 
                  position: "absolute", 
                  top: 8, 
                  right: 8, 
                  width: 8, 
                  height: 8, 
                  borderRadius: "50%", 
                  background: "#ef4444" 
                }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Buttons */}
      <div style={{ 
        padding: "clamp(12px, 2vh, 16px) clamp(8px, 2vw, 12px)", 
        borderTop: "1px solid #1e293b" 
      }}>
        {(!isMobile || (isMobile && !collapsed)) && (
          <>
            <button 
              onClick={() => !isMobile && setCollapsed(c => !c)}
              style={{ 
                width: "100%", 
                display: "flex", 
                alignItems: "center", 
                gap: "clamp(10px, 2vw, 12px)", 
                padding: "clamp(8px, 2vh, 10px) clamp(12px, 3vw, 14px)", 
                borderRadius: "clamp(10px, 2vw, 12px)", 
                border: "none", 
                cursor: "pointer", 
                background: "transparent", 
                color: "#94a3b8", 
                fontFamily: "var(--font-body)", 
                fontSize: "clamp(12px, 3vw, 13px)",
                transition: "all 0.2s"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#334155"; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; }}>
              <Icon path={collapsed && !isMobile ? PATHS.arrow : PATHS.menu} size={16} color="currentColor" />
              {!collapsed && <span>Collapse menu</span>}
            </button>
            <button 
              onClick={onHome}
              style={{ 
                width: "100%", 
                display: "flex", 
                alignItems: "center", 
                gap: "clamp(10px, 2vw, 12px)", 
                padding: "clamp(8px, 2vh, 10px) clamp(12px, 3vw, 14px)", 
                borderRadius: "clamp(10px, 2vw, 12px)", 
                border: "none", 
                cursor: "pointer", 
                background: "transparent", 
                color: "#94a3b8", 
                fontFamily: "var(--font-body)", 
                fontSize: "clamp(12px, 3vw, 13px)", 
                marginTop: 8,
                transition: "all 0.2s"
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#334155"; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#94a3b8"; }}>
              <Icon path={PATHS.home} size={16} color="currentColor" />
              {!collapsed && <span>Back to home</span>}
            </button>
          </>
        )}
        {isMobile && collapsed && (
          <button 
            onClick={() => setCollapsed(false)}
            style={{ 
              width: "100%", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              padding: "10px", 
              borderRadius: 12, 
              border: "none", 
              cursor: "pointer", 
              background: "transparent", 
              color: "#94a3b8"
            }}>
            <Icon path={PATHS.menu} size={20} color="currentColor" />
          </button>
        )}
      </div>
    </aside>
  );
};